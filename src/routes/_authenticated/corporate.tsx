import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { getCorporateDashboard } from "@/lib/corporate.functions";
import { useEffect, useState } from "react";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { BarChart3, Users, Calendar, Shield } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";

export const Route = createFileRoute("/_authenticated/corporate")({
  head: () => ({
    meta: [
      { title: "Corporate Dashboard | Velvana Escapes" },
      { name: "description", content: "Bookings, spend and traveller insights for your corporate travel programme." },
      { property: "og:title", content: "Corporate Dashboard | Velvana Escapes" },
      { property: "og:description", content: "Bookings, spend and traveller insights for your corporate travel programme." },
    ],
  }),
  component: CorporateDashboard,
});


interface DashboardStats {
  totalBookings: number;
  totalSpend: number;
  averageSavings: number;
  activeTravelers: number;
  upcomingTrips: number;
  pendingApprovals: number;
}

interface RecentBooking {
  id: string;
  travelerName: string;
  destination: string;
  date: string;
  amount: number;
  status: string;
}

interface MonthlySpend {
  month: string;
  amount: number;
}

interface TopDestination {
  name: string;
  bookings: number;
  spend: number;
}

interface TravelerProfile {
  id: string;
  name: string;
  email: string;
  department: string;
  tripsCount: number;
  totalSpend: number;
}

function CorporateDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentBookings, setRecentBookings] = useState<RecentBooking[]>([]);
  const [monthlySpend, setMonthlySpend] = useState<MonthlySpend[]>([]);
  const [topDestinations, setTopDestinations] = useState<TopDestination[]>([]);
  const [travelers, setTravelers] = useState<TravelerProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const loadDashboard = useServerFn(getCorporateDashboard);

  useEffect(() => {
    let cancelled = false;
    
    const loadInitial = async () => {
      try {
        const result = await loadDashboard();
        if (cancelled) return;
        if (result.forbidden) {
          setForbidden(true);
          setLoading(false);
          return;
        }
        if (!cancelled) {
          setStats(result.stats);
          setRecentBookings(result.recentBookings);
          setMonthlySpend(result.monthlySpend);
          setTopDestinations(result.topDestinations);
          setTravelers(result.travelers);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError("Failed to load dashboard data");
          setLoading(false);
        }
      }
    };
    
    loadInitial();
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <main id="main-content">
        <Navbar />
        <section className="flex min-h-screen items-center justify-center bg-velvana-ivory">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-velvana-green border-t-transparent" />
        </section>
      </main>
    );
  }

  if (forbidden) {
    return (
      <main id="main-content">
        <Navbar />
        <section className="flex min-h-screen items-center justify-center bg-velvana-ivory">
          <div className="max-w-md p-8 text-center">
            <h1 className="text-3xl font-medium text-velvana-charcoal">Team access only</h1>
            <p className="mt-4 text-velvana-muted">
              The corporate dashboard is available to Velvana team members. Contact us to set up a corporate account.
            </p>
            <Link href="/contact" className="mt-6 inline-flex rounded-full bg-velvana-green px-6 py-3 text-sm font-medium text-white">
              Contact us
            </Link>
          </div>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main id="main-content">
        <Navbar />
        <section className="flex min-h-screen items-center justify-center bg-velvana-ivory">
          <div className="text-center p-8">
            <p className="text-velvana-muted">{error}</p>
            <button onClick={() => window.location.reload()} className="mt-4 text-velvana-green underline">Retry</button>
          </div>
        </section>
      </main>
    );
  }

  const formatCurrency = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[50vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0002.jpg"
            alt="Corporate Travel Dashboard"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[50vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              Corporate Dashboard
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Business travel,
              <br />
              <span className="text-white/60">simplified.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Real-time insights, budget tracking, and traveler management for your corporate travel program.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-16 text-velvana-charcoal sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {stats && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6 mb-16">
              <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-velvana-muted">Total Bookings</p>
                <p className="mt-2 text-3xl font-medium text-velvana-green">{stats.totalBookings}</p>
              </div>
              <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-velvana-muted">Total Spend</p>
                <p className="mt-2 text-3xl font-medium text-velvana-charcoal">{formatCurrency(stats.totalSpend)}</p>
              </div>
              <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-velvana-muted">Average Savings</p>
                <p className="mt-2 text-3xl font-medium text-velvana-gold">{stats.averageSavings}%</p>
              </div>
              <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-velvana-muted">Active Travelers</p>
                <p className="mt-2 text-3xl font-medium text-velvana-green">{stats.activeTravelers}</p>
              </div>
              <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-velvana-muted">Upcoming Trips</p>
                <p className="mt-2 text-3xl font-medium text-velvana-charcoal">{stats.upcomingTrips}</p>
              </div>
              <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-velvana-muted">Pending Approvals</p>
                <p className="mt-2 text-3xl font-medium text-velvana-gold">{stats.pendingApprovals}</p>
              </div>
            </div>
          )}

          <div className="grid gap-8 lg:grid-cols-2 mb-16">
            <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
              <h3 className="text-xl font-medium mb-4">Monthly Spend</h3>
              <div className="h-64 flex items-end justify-around gap-2">
                {monthlySpend.map((item, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full bg-velvana-green rounded-t transition-all hover:bg-velvana-gold"
                      style={{ height: `${(item.amount / Math.max(...monthlySpend.map(m => m.amount)) * 100)}%` }}
                    />
                    <span className="mt-2 text-xs text-velvana-muted">{item.month}</span>
                    <span className="text-xs font-medium text-velvana-charcoal">{formatCurrency(item.amount)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
              <h3 className="text-xl font-medium mb-4">Top Destinations</h3>
              <div className="space-y-4">
                {topDestinations.map((dest, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-velvana-ivory">
                    <div>
                      <p className="font-medium text-velvana-charcoal">{dest.name}</p>
                      <p className="text-sm text-velvana-muted">{dest.bookings} bookings</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-velvana-green">{formatCurrency(dest.spend)}</p>
                      <p className="text-sm text-velvana-muted">{dest.bookings} trips</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 mb-16">
            <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-medium">Recent Bookings</h3>
                <Link href="/contact" className="text-sm text-velvana-green hover:underline">View all</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-velvana-charcoal/10">
                      <th className="text-left py-3 px-4 text-xs font-medium uppercase tracking-[0.2em] text-velvana-muted">Traveler</th>
                      <th className="text-left py-3 px-4 text-xs font-medium uppercase tracking-[0.2em] text-velvana-muted">Destination</th>
                      <th className="text-left py-3 px-4 text-xs font-medium uppercase tracking-[0.2em] text-velvana-muted">Date</th>
                      <th className="text-left py-3 px-4 text-xs font-medium uppercase tracking-[0.2em] text-velvana-muted">Amount</th>
                      <th className="text-left py-3 px-4 text-xs font-medium uppercase tracking-[0.2em] text-velvana-muted">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map((booking) => (
                      <tr key={booking.id} className="border-b border-velvana-charcoal/5">
                        <td className="py-3 px-4 text-sm font-medium">{booking.travelerName}</td>
                        <td className="py-3 px-4 text-sm text-velvana-muted">{booking.destination}</td>
                        <td className="py-3 px-4 text-sm text-velvana-muted">{formatDate(booking.date)}</td>
                        <td className="py-3 px-4 text-sm font-medium">{formatCurrency(booking.amount)}</td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-medium">Top Travelers</h3>
                <Link href="/contact" className="text-sm text-velvana-green hover:underline">View all</Link>
              </div>
              <div className="space-y-3">
                {travelers.slice(0, 5).map((traveler, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-velvana-ivory">
                    <div>
                      <p className="font-medium text-velvana-charcoal">{traveler.name}</p>
                      <p className="text-sm text-velvana-muted">{traveler.department} · {traveler.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-velvana-charcoal">{traveler.tripsCount} trips</p>
                      <p className="text-sm text-velvana-muted">{formatCurrency(traveler.totalSpend)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
            <h3 className="text-xl font-medium mb-4">Quick Actions</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Link href="/booking" className="flex flex-col items-center p-6 rounded-xl border border-velvana-charcoal/5 bg-white hover:border-velvana-green transition-colors">
                <Calendar className="h-8 w-8 text-velvana-green mb-2" />
                <span className="font-medium">Book Trip</span>
                <span className="text-sm text-velvana-muted">Create new booking</span>
              </Link>
              <Link href="/contact" className="flex flex-col items-center p-6 rounded-xl border border-velvana-charcoal/5 bg-white hover:border-velvana-green transition-colors">
                <Users className="h-8 w-8 text-velvana-green mb-2" />
                <span className="font-medium">Add Traveler</span>
                <span className="text-sm text-velvana-muted">Onboard employee</span>
              </Link>
              <Link href="/contact" className="flex flex-col items-center p-6 rounded-xl border border-velvana-charcoal/5 bg-white hover:border-velvana-green transition-colors">
                <BarChart3 className="h-8 w-8 text-velvana-green mb-2" />
                <span className="font-medium">Generate Report</span>
                <span className="text-sm text-velvana-muted">Export analytics</span>
              </Link>
              <Link href="/contact" className="flex flex-col items-center p-6 rounded-xl border border-velvana-charcoal/5 bg-white hover:border-velvana-green transition-colors">
                <Shield className="h-8 w-8 text-velvana-green mb-2" />
                <span className="font-medium">Policy Settings</span>
                <span className="text-sm text-velvana-muted">Manage compliance</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}