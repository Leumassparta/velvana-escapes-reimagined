import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Mail, Phone, CalendarCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  AdminCard,
  EmptyState,
  FilterChips,
  PageTitle,
  StatusBadge,
  fieldLabel,
  formatDate,
  selectClass,
} from "@/components/admin/admin-ui";

const requestsQuery = () =>
  queryOptions({
    queryKey: ["admin", "requests"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("inquiries")
        .select("id, kind, name, email, phone, subject, message, details, status, admin_notes, created_at")
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw new Error(error.message);
      return data ?? [];
    },
  });

export const Route = createFileRoute("/_authenticated/admin/requests")({
  loader: ({ context }) => context.queryClient.ensureQueryData(requestsQuery()),
  component: RequestsPage,
});

type Request = Awaited<ReturnType<NonNullable<ReturnType<typeof requestsQuery>["queryFn"]>>>[number];

const KINDS = [
  { value: "all", label: "All" },
  { value: "booking", label: "Booking requests" },
  { value: "contact", label: "Messages" },
  { value: "flights", label: "Flights" },
  { value: "hotels", label: "Hotels" },
  { value: "visa", label: "Visa" },
  { value: "insurance", label: "Insurance" },
] as const;
const STATUSES = ["new", "in_progress", "confirmed", "closed"] as const;
const STATUS_LABEL: Record<string, string> = { new: "New", in_progress: "In progress", confirmed: "Confirmed", closed: "Closed" };

function RequestsPage() {
  const { data } = useSuspenseQuery(requestsQuery());
  const [kind, setKind] = useState<(typeof KINDS)[number]["value"]>("all");
  const [status, setStatus] = useState<"open" | "all" | (typeof STATUSES)[number]>("open");

  const filtered = data.filter(
    (r) =>
      (kind === "all" || r.kind === kind) &&
      (status === "all" || (status === "open" ? r.status === "new" || r.status === "in_progress" : r.status === status)),
  );

  return (
    <div>
      <PageTitle title="Requests & messages" description="Contact messages, booking requests and service requests from the website." />
      <FilterChips
        options={KINDS.map((k) => ({ ...k, count: data.filter((r) => k.value === "all" || r.kind === k.value).length }))}
        value={kind}
        onChange={setKind}
      />
      <div className="mb-8 flex items-center gap-3">
        <label htmlFor="req-status" className="text-sm text-velvana-muted">Show</label>
        <select id="req-status" value={status} onChange={(e) => setStatus(e.target.value as typeof status)} className={`${selectClass} max-w-[200px]`}>
          <option value="open">Open (new + in progress)</option>
          <option value="all">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{STATUS_LABEL[s]}</option>
          ))}
        </select>
      </div>
      {filtered.length === 0 ? (
        <EmptyState>Nothing here right now.</EmptyState>
      ) : (
        <div className="space-y-4">
          {filtered.map((r) => (
            <RequestCard key={r.id} request={r} />
          ))}
        </div>
      )}
    </div>
  );
}

function RequestCard({ request: r }: { request: Request }) {
  const queryClient = useQueryClient();
  const [notes, setNotes] = useState(r.admin_notes ?? "");
  const [saving, setSaving] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const details = Object.entries((r.details ?? {}) as Record<string, unknown>).filter(
    ([, v]) => v !== null && v !== "" && v !== undefined,
  );

  const update = async (patch: { status?: string; admin_notes?: string | null }) => {
    setSaving(true);
    const { error } = await supabase.from("inquiries").update(patch).eq("id", r.id);
    setSaving(false);
    if (error) {
      toast.error(`Couldn't save: ${error.message}`);
      return false;
    }
    await queryClient.invalidateQueries({ queryKey: ["admin"] });
    return true;
  };

  return (
    <AdminCard>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-velvana-gold">
            {KINDS.find((k) => k.value === r.kind)?.label ?? r.kind} · {formatDate(r.created_at, true)}
          </p>
          <h3 className="mt-1 text-xl font-medium text-velvana-charcoal">{r.subject || "(no subject)"}</h3>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-velvana-muted">
            <span className="font-medium text-velvana-charcoal">{r.name}</span>
            <a href={`mailto:${r.email}`} className="inline-flex items-center gap-1 hover:text-velvana-green">
              <Mail size={14} /> {r.email}
            </a>
            {r.phone && (
              <a href={`tel:${r.phone}`} className="inline-flex items-center gap-1 hover:text-velvana-green">
                <Phone size={14} /> {r.phone}
              </a>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={r.status} />
          <select
            aria-label="Change status"
            value={r.status}
            disabled={saving}
            onChange={(e) => void update({ status: e.target.value })}
            className={`${selectClass} w-auto`}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{STATUS_LABEL[s]}</option>
            ))}
          </select>
        </div>
      </div>

      {details.length > 0 && (
        <dl className="mt-5 grid gap-x-6 gap-y-2 rounded-xl bg-velvana-ivory p-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {details.map(([key, value]) => (
            <div key={key}>
              <dt className="text-xs capitalize text-velvana-muted">{key}</dt>
              <dd className="font-medium text-velvana-charcoal">{String(value)}</dd>
            </div>
          ))}
        </dl>
      )}
      {r.message && <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-velvana-charcoal">{r.message}</p>}

      <div className="mt-5 grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <label htmlFor={`notes-${r.id}`} className={fieldLabel}>Team notes (private)</label>
          <Textarea id={`notes-${r.id}`} value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="mt-2 bg-white" />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={saving || notes === (r.admin_notes ?? "")}
            onClick={async () => {
              if (await update({ admin_notes: notes.trim() || null })) toast.success("Notes saved");
            }}
            className="rounded-full border border-velvana-charcoal/15 px-5 py-2 text-sm font-medium text-velvana-charcoal disabled:opacity-40"
          >
            Save notes
          </button>
          {r.status !== "confirmed" && (
            <button
              type="button"
              onClick={() => setConfirming((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full bg-velvana-green px-5 py-2 text-sm font-medium text-white"
            >
              <CalendarCheck size={16} /> Confirm booking
            </button>
          )}
        </div>
      </div>
      {confirming && <ConfirmBookingForm request={r} onDone={() => setConfirming(false)} />}
    </AdminCard>
  );
}

function ConfirmBookingForm({ request: r, onDone }: { request: Request; onDone: () => void }) {
  const queryClient = useQueryClient();
  const details = (r.details ?? {}) as Record<string, string | null>;
  const [title, setTitle] = useState(details["escape"] || r.subject || "");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(details["date"] || "");
  const [travelers, setTravelers] = useState(String(parseInt(details["travelers"] ?? "1", 10) || 1));
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = Number(amount);
    if (!title.trim() || !Number.isFinite(value) || value < 0) {
      toast.error("Add what was booked and the total amount in US dollars.");
      return;
    }
    setBusy(true);
    try {
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("id")
        .ilike("email", r.email)
        .maybeSingle();
      if (profileError) throw new Error(profileError.message);

      let points = 0;
      if (profile) {
        const { data: booking, error } = await supabase
          .from("bookings")
          .insert({
            user_id: profile.id,
            inquiry_id: r.id,
            title: title.trim(),
            amount: value,
            currency: "USD",
            date: date ? new Date(date).toISOString() : null,
            travelers: Math.max(1, parseInt(travelers, 10) || 1),
            status: "confirmed",
          })
          .select("points_awarded")
          .single();
        if (error) throw new Error(error.message);
        points = booking.points_awarded;
      }
      const { error: statusError } = await supabase.from("inquiries").update({ status: "confirmed" }).eq("id", r.id);
      if (statusError) throw new Error(statusError.message);
      await queryClient.invalidateQueries({ queryKey: ["admin"] });
      toast.success(
        profile
          ? `Booking confirmed. ${r.name} earned ${points.toLocaleString()} loyalty points.`
          : `Marked confirmed. ${r.email} has no member account yet, so no loyalty points were added.`,
      );
      onDone();
    } catch (error) {
      toast.error(`Couldn't confirm: ${error instanceof Error ? error.message : "unknown error"}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-5 grid gap-4 rounded-xl border border-velvana-green/20 bg-velvana-green/5 p-4 md:grid-cols-5 md:items-end">
      <div className="md:col-span-2">
        <label htmlFor={`title-${r.id}`} className={fieldLabel}>What was booked</label>
        <Input id={`title-${r.id}`} value={title} onChange={(e) => setTitle(e.target.value)} className="mt-2 h-10 bg-white" />
      </div>
      <div>
        <label htmlFor={`amount-${r.id}`} className={fieldLabel}>Total (USD)</label>
        <Input id={`amount-${r.id}`} type="number" min="0" step="1" value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-2 h-10 bg-white" />
      </div>
      <div>
        <label htmlFor={`date-${r.id}`} className={fieldLabel}>Travel date</label>
        <Input id={`date-${r.id}`} type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 h-10 bg-white" />
      </div>
      <div className="flex gap-2">
        <div className="w-20">
          <label htmlFor={`trav-${r.id}`} className={fieldLabel}>Guests</label>
          <Input id={`trav-${r.id}`} type="number" min="1" value={travelers} onChange={(e) => setTravelers(e.target.value)} className="mt-2 h-10 bg-white" />
        </div>
        <button type="submit" disabled={busy} className="mt-auto h-10 flex-1 rounded-full bg-velvana-green px-4 text-sm font-medium text-white disabled:opacity-50">
          {busy ? "Saving..." : "Confirm"}
        </button>
      </div>
      <p className="text-xs text-velvana-muted md:col-span-5">
        If {r.email} has a member account, the booking appears in their account and they earn 1 loyalty point per dollar.
      </p>
    </form>
  );
}
