"use server";

import { site } from "@/lib/site";

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "phone" | "email" | "country" | "specialty" | "message", string>>;
  whatsapp?: string;
};

const clean = (v: FormDataEntryValue | null, max = 500) => String(v ?? "").trim().slice(0, max);
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: bots fill hidden fields
  if (clean(formData.get("company"))) return { status: "success", message: "Thank you!" };

  const data = {
    name: clean(formData.get("name"), 100),
    phone: clean(formData.get("phone"), 30),
    email: clean(formData.get("email"), 120),
    country: clean(formData.get("country"), 60),
    specialty: clean(formData.get("specialty"), 80),
    message: clean(formData.get("message"), 2000),
  };

  const errors: EnquiryState["errors"] = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (!/^[+\d][\d\s-]{6,}$/.test(data.phone)) errors.phone = "Please enter a valid phone / WhatsApp number.";
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Please enter a valid email.";
  if (Object.keys(errors).length) return { status: "error", errors, message: "Please check the highlighted fields." };

  const summary = [
    `Name: ${data.name}`,
    `Phone/WhatsApp: ${data.phone}`,
    data.email && `Email: ${data.email}`,
    data.country && `Country: ${data.country}`,
    data.specialty && `Specialty: ${data.specialty}`,
    data.message && `Message: ${data.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsapp = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(`New enquiry from website\n\n${summary}`)}`;

  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM ?? "SHT Website <onboarding@resend.dev>",
          to: [process.env.ENQUIRY_TO ?? site.email],
          reply_to: data.email || undefined,
          subject: `New enquiry: ${data.name}${data.specialty ? ` — ${data.specialty}` : ""}`,
          html: `<h2>New website enquiry</h2><pre style="font-family:inherit;font-size:14px">${escape(summary)}</pre>`,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
    } catch (err) {
      console.error("Enquiry email failed", err);
      return {
        status: "error",
        message: "We couldn't send your message right now. Please send it on WhatsApp instead.",
        whatsapp,
      };
    }
  } else {
    // No email provider configured yet — log so nothing is lost during development.
    console.info("[enquiry]\n" + summary);
  }

  return {
    status: "success",
    message: "Thank you! Our care team will contact you within a few hours.",
    whatsapp,
  };
}
