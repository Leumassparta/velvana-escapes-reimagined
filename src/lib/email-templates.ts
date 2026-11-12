/** Branded HTML emails for the Velvana inbox and newsletter (ported from the original site). */

export function escapeHtml(value: string | number | null | undefined): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const HEADER = `
  <div style="background: #123c2f; padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
    <h1 style="color: #c9a45c; margin: 0; font-family: Georgia, serif; font-size: 28px;">VELVANA</h1>
    <p style="color: #dfc27d; margin: 5px 0 0; font-size: 12px; letter-spacing: 0.3em;">ESCAPES</p>
  </div>`;

function shell(inner: string) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #171a18; max-width: 600px; margin: 0 auto; padding: 20px;">
${inner}
</body></html>`;
}

function row(label: string, value: string, highlight = false) {
  return `<tr>
    <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: 600; color: #6f756f; width: 140px;">${label}:</td>
    <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: ${highlight ? "#123c2f" : "#171a18"};">${value}</td>
  </tr>`;
}

function block(label: string, text: string) {
  return `<div style="margin-top: 20px; padding: 15px; background: #f8f5ed; border-radius: 8px;">
    <p style="margin: 0 0 10px; font-weight: 600; color: #6f756f;">${label}:</p>
    <p style="margin: 0; white-space: pre-wrap; color: #171a18;">${escapeHtml(text)}</p>
  </div>`;
}

function footer(text: string) {
  return `<p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #f0f0f0; font-size: 12px; color: #6f756f;">${text} on ${new Date().toUTCString()}</p>`;
}

export function contactEmailHtml(input: { name: string; email: string; subject: string; message: string }) {
  const email = escapeHtml(input.email);
  return shell(`${HEADER}
  <div style="background: #ffffff; padding: 30px; border: 1px solid #d9e4df; border-top: none; border-radius: 0 0 12px 12px;">
    <h2 style="color: #123c2f; margin-top: 0;">New Contact Inquiry</h2>
    <table style="width: 100%; border-collapse: collapse;">
      ${row("Name", escapeHtml(input.name))}
      ${row("Email", `<a href="mailto:${email}" style="color: #123c2f; text-decoration: none;">${email}</a>`, true)}
      ${row("Subject", escapeHtml(input.subject))}
    </table>
    ${block("Message", input.message)}
    ${footer("Sent from Velvana Escapes website contact form")}
  </div>`);
}

export function bookingEmailHtml(input: {
  name: string;
  email: string;
  phone: string;
  escape: string;
  date?: string | undefined;
  travelers?: string | undefined;
  message?: string | undefined;
}) {
  const email = escapeHtml(input.email);
  return shell(`${HEADER}
  <div style="background: #ffffff; padding: 30px; border: 1px solid #d9e4df; border-top: none; border-radius: 0 0 12px 12px;">
    <h2 style="color: #123c2f; margin-top: 0;">New Booking Inquiry</h2>
    <table style="width: 100%; border-collapse: collapse;">
      ${row("Name", escapeHtml(input.name))}
      ${row("Email", `<a href="mailto:${email}" style="color: #123c2f; text-decoration: none;">${email}</a>`, true)}
      ${row("Phone", escapeHtml(input.phone))}
      ${row("Escape", escapeHtml(input.escape), true)}
      ${row("Preferred Date", escapeHtml(input.date || "Not specified"))}
      ${row("Travelers", escapeHtml(input.travelers || "Not specified"))}
    </table>
    ${input.message ? block("Special Requests", input.message) : ""}
    ${footer("Submitted from Velvana Escapes website")}
  </div>`);
}

export function newsletterWelcomeHtml(siteUrl: string) {
  return shell(`
  <div style="background: #123c2f; padding: 40px 30px; text-align: center; border-radius: 12px 12px 0 0;">
    <h1 style="color: #c9a45c; margin: 0; font-family: Georgia, serif; font-size: 32px;">VELVANA</h1>
    <p style="color: #dfc27d; margin: 5px 0 0; font-size: 14px; letter-spacing: 0.3em;">ESCAPES</p>
    <p style="color: #ffffff; margin: 20px 0 0; font-size: 18px;">Welcome to the family!</p>
  </div>
  <div style="background: #ffffff; padding: 40px 30px; border: 1px solid #d9e4df; border-top: none; border-radius: 0 0 12px 12px;">
    <p style="font-size: 16px; color: #171a18;">Thank you for subscribing to the Velvana Escapes newsletter. You'll now receive:</p>
    <ul style="color: #171a18; padding-left: 20px;">
      <li style="margin-bottom: 10px;">Exclusive escape offers</li>
      <li style="margin-bottom: 10px;">Travel inspiration &amp; guides</li>
      <li style="margin-bottom: 10px;">Insider tips from our team</li>
      <li style="margin-bottom: 10px;">Early access to new destinations</li>
    </ul>
    <div style="text-align: center; margin-top: 30px;">
      <a href="${escapeHtml(siteUrl)}/escapes" style="display: inline-block; background: #123c2f; color: #ffffff; padding: 14px 28px; border-radius: 50px; text-decoration: none; font-weight: 600;">Explore Escapes</a>
    </div>
    <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #f0f0f0; font-size: 12px; color: #6f756f; text-align: center;">
      Velvana Escapes · Nairobi, Kenya
    </p>
  </div>`);
}

export const SERVICE_LABELS = {
  flights: "Flight Booking",
  hotels: "Hotel Reservation",
  visa: "Visa Assistance",
  insurance: "Travel Insurance",
} as const;
export type ServiceKind = keyof typeof SERVICE_LABELS;

export function serviceRequestEmailHtml(input: {
  service: ServiceKind;
  name: string;
  email: string;
  phone?: string | undefined;
  fields: [string, string][];
  message?: string | undefined;
}) {
  const email = escapeHtml(input.email);
  return shell(`${HEADER}
  <div style="background: #ffffff; padding: 30px; border: 1px solid #d9e4df; border-top: none; border-radius: 0 0 12px 12px;">
    <h2 style="color: #123c2f; margin-top: 0;">New ${SERVICE_LABELS[input.service]} Request</h2>
    <table style="width: 100%; border-collapse: collapse;">
      ${row("Name", escapeHtml(input.name))}
      ${row("Email", `<a href="mailto:${email}" style="color: #123c2f; text-decoration: none;">${email}</a>`, true)}
      ${row("Phone", escapeHtml(input.phone || "Not given"))}
      ${input.fields.map(([label, value]) => row(escapeHtml(label), escapeHtml(value || "Not specified"))).join("")}
    </table>
    ${input.message ? block("Notes", input.message) : ""}
    ${footer("Submitted from Velvana Escapes website")}
  </div>`);
}

/** Confirmation sent to the person who submitted a form, so they know we received it. */
export function customerConfirmationHtml(input: {
  name: string;
  heading: string;
  intro: string;
  summary: [string, string][];
  siteUrl: string;
}) {
  return shell(`${HEADER}
  <div style="background: #ffffff; padding: 30px; border: 1px solid #d9e4df; border-top: none; border-radius: 0 0 12px 12px;">
    <h2 style="color: #123c2f; margin-top: 0; font-family: Georgia, serif;">${escapeHtml(input.heading)}</h2>
    <p style="color: #171a18;">Dear ${escapeHtml(input.name)},</p>
    <p style="color: #171a18;">${escapeHtml(input.intro)}</p>
    ${
      input.summary.length
        ? `<table style="width: 100%; border-collapse: collapse; margin-top: 10px;">${input.summary
            .filter(([, value]) => value)
            .map(([label, value]) => row(escapeHtml(label), escapeHtml(value)))
            .join("")}</table>`
        : ""
    }
    <p style="color: #171a18; margin-top: 24px;">If you'd like to add anything, simply reply to this email or message us on WhatsApp at +254 792 404 738.</p>
    <div style="text-align: center; margin-top: 30px;">
      <a href="${escapeHtml(input.siteUrl)}/escapes" style="display: inline-block; background: #123c2f; color: #ffffff; padding: 14px 28px; border-radius: 50px; text-decoration: none; font-weight: 600;">Explore more escapes</a>
    </div>
    <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #f0f0f0; font-size: 12px; color: #6f756f; text-align: center;">
      Velvana Escapes · Nairobi, Kenya · hello@velvanaescapes.com
    </p>
  </div>`);
}
