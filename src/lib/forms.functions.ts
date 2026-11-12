import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { createPublicSupabase } from "@/lib/supabase-public";
import {
  SERVICE_LABELS,
  bookingEmailHtml,
  contactEmailHtml,
  customerConfirmationHtml,
  newsletterWelcomeHtml,
  serviceRequestEmailHtml,
} from "@/lib/email-templates";

/*
 * Contact, booking and newsletter forms. Every submission is saved in the database first,
 * then emailed through Resend when it is connected (a failed email never loses the submission).
 */

const RESEND_GATEWAY = "https://connector-gateway.lovable.dev/resend";

async function sendEmail(message: { to: string[]; subject: string; html: string; replyTo?: string }) {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const resendKey = process.env["RESEND_API_KEY"];
  if (!lovableKey || !resendKey) {
    console.warn("Email not sent: Resend is not connected yet");
    return { success: false as const, reason: "not_configured" };
  }
  const from = `Velvana Escapes <${process.env["CONTACT_FROM_EMAIL"] || "onboarding@resend.dev"}>`;
  try {
    const res = await fetch(`${RESEND_GATEWAY}/emails`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": resendKey,
      },
      body: JSON.stringify({
        from,
        to: message.to,
        subject: message.subject,
        html: message.html,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
      }),
    });
    if (!res.ok) {
      console.error(`Resend request failed [${res.status}]: ${await res.text()}`);
      return { success: false as const, reason: "send_failed" };
    }
    return { success: true as const };
  } catch (error) {
    console.error("Email send error:", error);
    return { success: false as const, reason: "send_failed" };
  }
}

function siteOrigin() {
  return new URL(getRequest().url).origin;
}

function inboxAddress() {
  return process.env["CONTACT_INBOX_EMAIL"] || "hello@velvanaescapes.com";
}

const email = z.string().trim().email("Invalid email format").max(320);

export const contactSchema = z.object({
  name: z.string().trim().min(1, "All fields are required").max(200),
  email,
  subject: z.string().trim().min(1, "All fields are required").max(300),
  message: z.string().trim().min(1, "All fields are required").max(5000),
});

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: z.input<typeof contactSchema>) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const sb = createPublicSupabase();
    const { error } = await sb.from("inquiries").insert({
      kind: "contact",
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });
    if (error) {
      console.error("Contact save error:", error.message);
      throw new Error("Failed to send message. Please try again.");
    }
    await sendEmail({
      to: [inboxAddress()],
      subject: `New Contact: ${data.subject}`,
      html: contactEmailHtml(data),
      replyTo: data.email,
    });
    await sendEmail({
      to: [data.email],
      subject: "We've received your message — Velvana Escapes",
      html: customerConfirmationHtml({
        name: data.name,
        heading: "Thank you for getting in touch",
        intro: "We've received your message and a member of our team will get back to you within 24 hours.",
        summary: [["Subject", data.subject]],
        siteUrl: siteOrigin(),
      }),
      replyTo: inboxAddress(),
    });
    return { message: "Message sent successfully! We'll get back to you within 24 hours." };
  });

export const bookingSchema = z.object({
  name: z.string().trim().min(1, "Required fields are missing").max(200),
  email,
  phone: z.string().trim().min(1, "Required fields are missing").max(50),
  escape: z.string().trim().min(1, "Required fields are missing").max(300),
  destination: z.string().trim().max(300).optional(),
  experience: z.string().trim().max(300).optional(),
  date: z.string().trim().max(50).optional(),
  travelers: z.string().trim().max(20).optional(),
  message: z.string().trim().max(5000).optional(),
});

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((input: z.input<typeof bookingSchema>) => bookingSchema.parse(input))
  .handler(async ({ data }) => {
    const sb = createPublicSupabase();
    const { error } = await sb.from("inquiries").insert({
      kind: "booking",
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.escape,
      message: data.message ?? null,
      details: {
        escape: data.escape,
        destination: data.destination ?? null,
        experience: data.experience ?? null,
        date: data.date ?? null,
        travelers: data.travelers ?? null,
      },
    });
    if (error) {
      console.error("Booking save error:", error.message);
      throw new Error("Failed to submit booking. Please try again.");
    }
    await sendEmail({
      to: [inboxAddress()],
      subject: `New Booking Inquiry: ${data.escape}`,
      html: bookingEmailHtml(data),
      replyTo: data.email,
    });
    await sendEmail({
      to: [data.email],
      subject: `Your booking request: ${data.escape}`,
      html: customerConfirmationHtml({
        name: data.name,
        heading: "Your booking request is in",
        intro: "Thank you for choosing Velvana Escapes. We've received your request and will confirm availability within 24 hours.",
        summary: [
          ["Escape", data.escape],
          ["Preferred date", data.date ?? ""],
          ["Travellers", data.travelers ?? ""],
        ],
        siteUrl: siteOrigin(),
      }),
      replyTo: inboxAddress(),
    });
    return { message: "Booking inquiry received! We'll confirm availability within 24 hours." };
  });

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((input: { email: string }) => z.object({ email }).parse(input))
  .handler(async ({ data }) => {
    const sb = createPublicSupabase();
    const normalized = data.email.toLowerCase();
    const { error } = await sb.from("newsletter_subscribers").insert({ email: normalized });
    const alreadySubscribed = error?.code === "23505";
    if (error && !alreadySubscribed) {
      console.error("Newsletter save error:", error.message);
      throw new Error("Failed to subscribe. Please try again.");
    }
    if (!alreadySubscribed) {
      const origin = siteOrigin();
      await sendEmail({
        to: [normalized],
        subject: "Welcome to Velvana Escapes!",
        html: newsletterWelcomeHtml(origin),
      });
    }
    return { message: "Welcome to the Velvana family! Check your inbox." };
  });

const serviceKind = z.enum(["flights", "hotels", "visa", "insurance"]);

export const serviceRequestSchema = z.object({
  service: serviceKind,
  name: z.string().trim().min(1, "Please enter your name").max(200),
  email,
  phone: z.string().trim().max(50).optional(),
  /** Service-specific answers as label/value pairs (e.g. "From" → "Nairobi"). */
  fields: z
    .array(z.tuple([z.string().trim().min(1).max(80), z.string().trim().max(300)]))
    .max(12),
  message: z.string().trim().max(5000).optional(),
});

/** Request forms on the Flights, Hotels, Visa Assistance and Travel Insurance pages. */
export const submitServiceRequest = createServerFn({ method: "POST" })
  .inputValidator((input: z.input<typeof serviceRequestSchema>) => serviceRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const label = SERVICE_LABELS[data.service];
    const sb = createPublicSupabase();
    const { error } = await sb.from("inquiries").insert({
      kind: data.service,
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      subject: `${label} request`,
      message: data.message || null,
      details: Object.fromEntries(data.fields),
    });
    if (error) {
      console.error("Service request save error:", error.message);
      throw new Error("Failed to send your request. Please try again.");
    }
    await sendEmail({
      to: [inboxAddress()],
      subject: `New ${label} Request from ${data.name}`,
      html: serviceRequestEmailHtml({ ...data, phone: data.phone, message: data.message }),
      replyTo: data.email,
    });
    await sendEmail({
      to: [data.email],
      subject: `We've received your ${label.toLowerCase()} request — Velvana Escapes`,
      html: customerConfirmationHtml({
        name: data.name,
        heading: `Your ${label.toLowerCase()} request is in`,
        intro: "Thank you for reaching out. Our travel team has your details and will be in touch shortly.",
        summary: data.fields,
        siteUrl: siteOrigin(),
      }),
      replyTo: inboxAddress(),
    });
    return { message: "Request received! Our team will be in touch shortly." };
  });
