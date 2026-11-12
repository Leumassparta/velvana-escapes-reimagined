import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import { submitServiceRequest } from "@/lib/forms.functions";
import { VelvanaButton } from "@/components/ui/velvana-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type ServiceKind = "flights" | "hotels" | "visa" | "insurance";

const labelClass = "block text-xs uppercase tracking-[0.2em] text-velvana-muted";

/**
 * Contact details + submit for a service request. The page supplies the trip details it
 * already collects (from/to, dates, plan...) as label/value pairs.
 */
export function ServiceRequestForm({
  service,
  fields,
  submitLabel,
  validate,
}: {
  service: ServiceKind;
  fields: [string, string][];
  submitLabel: string;
  /** Returns an error message when the trip details are incomplete. */
  validate?: () => string | null;
}) {
  const send = useServerFn(submitServiceRequest);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const problem = validate?.() ?? (!name.trim() || !email.trim() ? "Please enter your name and email." : null);
    if (problem) {
      toast.error(problem);
      return;
    }
    setSubmitting(true);
    try {
      const result = await send({
        data: {
          service,
          name,
          email,
          phone: phone || undefined,
          message: message || undefined,
          fields: fields.map(([label, value]) => [label, value || "Not specified"] as [string, string]),
        },
      });
      setSent(true);
      toast.success(result.message);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-velvana-ivory p-8 text-center" role="status">
        <CheckCircle2 size={36} className="text-velvana-green" />
        <p className="text-xl font-medium text-velvana-charcoal">Thank you, {name.split(" ")[0]}!</p>
        <p className="max-w-md text-sm text-velvana-muted">
          We&apos;ve received your request and sent a copy to {email}. Our travel team will be in touch shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setMessage("");
          }}
          className="mt-2 text-sm font-medium text-velvana-green underline underline-offset-4"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <label htmlFor={`${service}-name`} className={labelClass}>Your name *</label>
          <Input id={`${service}-name`} value={name} onChange={(e) => setName(e.target.value)} maxLength={200} className="mt-2 h-12" autoComplete="name" />
        </div>
        <div>
          <label htmlFor={`${service}-email`} className={labelClass}>Email *</label>
          <Input id={`${service}-email`} type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={320} className="mt-2 h-12" autoComplete="email" />
        </div>
        <div>
          <label htmlFor={`${service}-phone`} className={labelClass}>Phone / WhatsApp</label>
          <Input id={`${service}-phone`} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={50} className="mt-2 h-12" autoComplete="tel" />
        </div>
      </div>
      <div>
        <label htmlFor={`${service}-notes`} className={labelClass}>Anything else we should know?</label>
        <Textarea id={`${service}-notes`} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={5000} rows={3} className="mt-2" />
      </div>
      <VelvanaButton type="submit" className="w-full" icon disabled={submitting}>
        {submitting ? "Sending..." : submitLabel}
      </VelvanaButton>
    </form>
  );
}
