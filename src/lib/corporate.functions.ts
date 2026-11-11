import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/**
 * Corporate dashboard data. Only team members with the admin role can see company-wide
 * bookings and traveller details; everyone else gets `forbidden: true`.
 */
export const getCorporateDashboard = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", {
      _user_id: userId,
      _role: "admin",
    });
    if (roleError) {
      console.error("Role check failed:", roleError.message);
      throw new Error("Failed to load dashboard data");
    }
    if (!isAdmin) return { forbidden: true as const };

    const [bookingsRes, travelerRolesRes] = await Promise.all([
      supabase
        .from("bookings")
        .select("id, user_id, amount, status, date, created_at, destination:destinations(name)")
        .order("created_at", { ascending: false }),
      supabase.from("user_roles").select("user_id").eq("role", "traveler"),
    ]);
    if (bookingsRes.error || travelerRolesRes.error) {
      console.error("Dashboard query failed:", bookingsRes.error?.message ?? travelerRolesRes.error?.message);
      throw new Error("Failed to load dashboard data");
    }
    const bookings = bookingsRes.data ?? [];
    const travelerIds = (travelerRolesRes.data ?? []).map((r) => r.user_id);

    const profileIds = [...new Set([...bookings.slice(0, 5).map((b) => b.user_id), ...travelerIds])];
    const profilesRes = profileIds.length
      ? await supabase.from("profiles").select("id, name, email").in("id", profileIds)
      : { data: [], error: null };
    if (profilesRes.error) {
      console.error("Profiles query failed:", profilesRes.error.message);
      throw new Error("Failed to load dashboard data");
    }
    const profiles = new Map((profilesRes.data ?? []).map((p) => [p.id, p]));

    const now = Date.now();
    const stats = {
      totalBookings: bookings.length,
      totalSpend: bookings.reduce((sum, b) => sum + b.amount, 0),
      averageSavings: 30,
      activeTravelers: travelerIds.length,
      upcomingTrips: bookings.filter((b) => b.status === "confirmed" && b.date && Date.parse(b.date) >= now).length,
      pendingApprovals: bookings.filter((b) => b.status === "pending").length,
    };

    const recentBookings = bookings.slice(0, 5).map((b) => ({
      id: b.id,
      travelerName: profiles.get(b.user_id)?.name || "Unknown",
      destination: b.destination?.name || "Unknown",
      date: b.date ?? b.created_at,
      amount: b.amount,
      status: b.status,
    }));

    // Last 12 months of spend by booking date.
    const since = new Date();
    since.setMonth(since.getMonth() - 12);
    const monthly = new Map<string, { month: string; amount: number; sort: number }>();
    for (const b of bookings) {
      if (!b.date) continue;
      const d = new Date(b.date);
      if (d < since) continue;
      const sort = d.getUTCFullYear() * 12 + d.getUTCMonth();
      const month = d.toLocaleString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
      const entry = monthly.get(month) ?? { month, amount: 0, sort };
      entry.amount += b.amount;
      monthly.set(month, entry);
    }
    const monthlySpend = [...monthly.values()].sort((a, b) => a.sort - b.sort).map(({ month, amount }) => ({ month, amount }));

    const byDestination = new Map<string, { name: string; bookings: number; spend: number }>();
    for (const b of bookings) {
      const name = b.destination?.name;
      if (!name) continue;
      const entry = byDestination.get(name) ?? { name, bookings: 0, spend: 0 };
      entry.bookings += 1;
      entry.spend += b.amount;
      byDestination.set(name, entry);
    }
    const topDestinations = [...byDestination.values()].sort((a, b) => b.bookings - a.bookings).slice(0, 5);

    const travelers = travelerIds
      .slice(0, 10)
      .map((id) => {
        const own = bookings.filter((b) => b.user_id === id);
        const p = profiles.get(id);
        return {
          id,
          name: p?.name || "Unknown",
          email: p?.email ?? "",
          department: "General",
          tripsCount: own.length,
          totalSpend: own.reduce((sum, b) => sum + b.amount, 0),
        };
      })
      .sort((a, b) => b.totalSpend - a.totalSpend);

    return { forbidden: false as const, stats, recentBookings, monthlySpend, topDestinations, travelers };
  });
