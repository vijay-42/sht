"use client";

import { useActionState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { submitEnquiry, type EnquiryState } from "@/app/actions";
import { WhatsAppIcon } from "./icons";

const countries = ["Saudi Arabia", "UAE", "Oman", "Kuwait", "Qatar", "Bahrain", "Iraq", "Yemen", "Sudan", "Nigeria", "Kenya", "Ethiopia", "Other"];

export default function EnquiryForm({
  specialties,
  compact = false,
  defaultSpecialty = "",
}: {
  specialties: string[];
  compact?: boolean;
  defaultSpecialty?: string;
}) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: "idle" });

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <CheckCircle2 className="size-12 text-leaf-600" strokeWidth={1.5} />
        <h3 className="mt-4 font-serif text-3xl font-normal">Enquiry received</h3>
        <p className="mt-2 max-w-sm text-slate-600">{state.message}</p>
        {state.whatsapp && (
          <a href={state.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6">
            <WhatsAppIcon className="size-5" /> Also send on WhatsApp
          </a>
        )}
      </div>
    );
  }

  const err = state.errors ?? {};
  const field = (name: keyof typeof err) =>
    err[name] ? (
      <p id={`${name}-error`} className="mt-1 text-xs text-heart-600">
        {err[name]}
      </p>
    ) : null;

  return (
    <form action={action} className="grid gap-4" noValidate>
      {/* honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor="name" className="mb-1.5 block text-[13px] font-medium text-ink">
            Full name <span className="text-heart-500">*</span>
          </label>
          <input id="name" name="name" required className="input" placeholder="Your name" autoComplete="name" aria-invalid={!!err.name} aria-describedby={err.name ? "name-error" : undefined} />
          {field("name")}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-[13px] font-medium text-ink">
            WhatsApp / Phone <span className="text-heart-500">*</span>
          </label>
          <input id="phone" name="phone" type="tel" required className="input" placeholder="+966 5x xxx xxxx" autoComplete="tel" aria-invalid={!!err.phone} aria-describedby={err.phone ? "phone-error" : undefined} />
          {field("phone")}
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-ink">
            Email
          </label>
          <input id="email" name="email" type="email" className="input" placeholder="you@example.com" autoComplete="email" aria-invalid={!!err.email} aria-describedby={err.email ? "email-error" : undefined} />
          {field("email")}
        </div>
      )}

      <div className={`grid gap-4 ${compact ? "grid-cols-2" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor="country" className="mb-1.5 block text-[13px] font-medium text-ink">
            Country
          </label>
          <select id="country" name="country" className="input" defaultValue="">
            <option value="" disabled>
              Select
            </option>
            {countries.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="specialty" className="mb-1.5 block text-[13px] font-medium text-ink">
            Treatment
          </label>
          <select id="specialty" name="specialty" className="input" defaultValue={defaultSpecialty}>
            <option value="" disabled>
              Select
            </option>
            {specialties.map((s) => (
              <option key={s}>{s}</option>
            ))}
            <option>Not sure / Other</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-[13px] font-medium text-ink">
          Tell us about your condition
        </label>
        <textarea id="message" name="message" rows={compact ? 3 : 4} className="input resize-none" placeholder="Briefly describe the condition or treatment you need" />
      </div>

      {state.status === "error" && state.message && (
        <div className="rounded-[6px] border border-heart-500/30 bg-heart-500/5 px-4 py-3 text-sm text-heart-600" role="alert">
          {state.message}
          {state.whatsapp && (
            <a href={state.whatsapp} target="_blank" rel="noopener noreferrer" className="ml-1 font-semibold underline">
              Send on WhatsApp
            </a>
          )}
        </div>
      )}

      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={pending} className={`btn-primary py-4 text-base ${compact ? "w-full" : "w-full sm:w-auto sm:px-8"}`}>
          {pending ? <Loader2 className="size-5 animate-spin" /> : null}
          {pending ? "Sending…" : "Send enquiry"}
          {!pending && <ArrowRight className="size-4" />}
        </button>
      </div>
      <p className={`text-xs text-muted ${compact ? "text-center" : ""}`}>Your information is confidential and only used to respond to your enquiry.</p>
    </form>
  );
}
