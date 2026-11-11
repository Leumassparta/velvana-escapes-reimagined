import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { createPublicSupabase } from "@/lib/supabase-public";
import { bookingEmailHtml, contactEmailHtml, newsletterWelcomeHtml } from "@/lib/email-templates";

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
      const origin = new URL(getRequest().url).origin;
      await sendEmail({
        to: [normalized],
        subject: "Welcome to Velvana Escapes!",
        html: newsletterWelcomeHtml(origin),
      });
    }
    return { message: "Welcome to the Velvana family! Check your inbox." };
  });
