"use client";

import Script from "next/script";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useRef, useState, type FormEvent } from "react";
import { validateLead, type LeadKind, type Values } from "@/lib/lead";
import { getAttribution, track } from "@/lib/track";

const TURNSTILE = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
type Option = { value: string; label: string };
type Props = { services: Option[]; phone: string; phoneHref: string };

const PROPERTY = {
  residential: ["House", "Apartment", "Condo or townhouse", "Other"],
  commercial: ["Apartment building", "HOA or condo community", "Office", "Retail", "Clinic", "School", "Vacant unit", "Other"],
};
const FREQUENCY = {
  residential: ["One time", "Weekly", "Every two weeks", "Monthly", "Not sure yet"],
  commercial: ["One time", "Daily", "Several times a week", "Weekly", "Monthly", "Not sure yet"],
};

/** The fallback is the full form, so it is in the HTML before any script runs. */
export function QuoteForm(props: Props) {
  return <Suspense fallback={<Form {...props} kind0="residential" service0="" />}><FromUrl {...props} /></Suspense>;
}
function FromUrl(props: Props) {
  const q = useSearchParams();
  const kind0: LeadKind = q.get("type") === "commercial" ? "commercial" : "residential";
  return <Form key={kind0 + q.get("service")} {...props} kind0={kind0} service0={q.get("service") ?? ""} />;
}

function Form({ services, phone, phoneHref, kind0, service0 }: Props & { kind0: LeadKind; service0: string }) {
  const router = useRouter();
  const [kind, setKind] = useState<LeadKind>(kind0);
  const [errors, setErrors] = useState<Values>({});
  const [failed, setFailed] = useState("");
  const [busy, setBusy] = useState(false);
  const started = useRef(false);
  const leadId = useRef("");
  const form = useRef<HTMLFormElement>(null);

  const start = () => { if (!started.current) { started.current = true; track("form_start", { form: kind }); } };

  function showErrors(e: Values) {
    setErrors(e);
    const first = Object.keys(e)[0];
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const raw = Object.fromEntries(new FormData(e.currentTarget)) as Values;
    const { errors: found } = validateLead(kind, raw);
    setFailed("");
    if (Object.keys(found).length) return showErrors(found);
    setErrors({});
    setBusy(true);
    leadId.current ||= crypto.randomUUID(); // a retry keeps the id, so the server can spot the repeat
    try {
      const res = await fetch("/api/leads/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...raw, kind, leadId: leadId.current, attribution: getAttribution() }) });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        try { sessionStorage.setItem("hp-lead", JSON.stringify({ id: leadId.current, kind })); } catch {}
        router.push(`/thank-you/?type=${kind}`);
        return;
      }
      if (body.errors) showErrors(body.errors);
      else setFailed(body.message || "Your request didn’t go through.");
    } catch {
      setFailed("We couldn’t reach the server. Check your connection and try again.");
    }
    (window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset();
    setBusy(false);
  }

  const field = (name: string, label: string, opts: { type?: string; required?: boolean; auto?: string; mode?: "tel" | "email" | "numeric"; options?: (string | Option)[]; value?: string; hint?: string; wide?: boolean } = {}) => {
    const id = `q-${name}`;
    const described = [opts.hint && `${id}-hint`, errors[name] && `${id}-err`].filter(Boolean).join(" ") || undefined;
    const shared = { id, name, className: "field mt-1.5", "aria-invalid": errors[name] ? true : undefined, "aria-describedby": described, required: opts.required };
    return (
      <div key={`${kind}-${name}`} className={opts.wide ? "sm:col-span-2" : ""}>
        <label htmlFor={id} className="font-semibold">{label}{!opts.required && <span className="font-normal text-ink-soft"> (optional)</span>}</label>
        {opts.hint && <p id={`${id}-hint`} className="text-[0.95rem] text-ink-soft">{opts.hint}</p>}
        {opts.options ? (
          <select {...shared} defaultValue={opts.value ?? ""}><option value="">{name.endsWith("rooms") ? "–" : "Choose one"}</option>{opts.options.map((o) => { const v = typeof o === "string" ? { value: o, label: o } : o; return <option key={v.value} value={v.value}>{v.label}</option>; })}</select>
        ) : opts.type === "textarea" ? <textarea {...shared} rows={4} maxLength={2000} />
          : <input {...shared} type={opts.type ?? "text"} inputMode={opts.mode} autoComplete={opts.auto} maxLength={160} />}
        {errors[name] && <p id={`${id}-err`} className="mt-1.5 text-[0.97rem] font-medium text-action-dark">{errors[name]}</p>}
      </div>
    );
  };
  const home = kind === "residential";
  const count = Object.keys(errors).length;

  return (
    <form ref={form} action="/api/leads/" method="post" noValidate onSubmit={submit} onInput={start}>
      <fieldset>
        <legend className="font-semibold">What needs cleaning?</legend>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          {([["residential", "My home"], ["commercial", "A business or building"]] as const).map(([v, l]) => (
            <label key={v} className="flex cursor-pointer items-center gap-2.5 rounded-[5px] border border-[#8b9196] px-3.5 py-3 font-medium leading-tight has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-action">
              <input type="radio" name="kind" value={v} checked={kind === v} onChange={() => { setKind(v); setErrors({}); }} className="h-4 w-4 shrink-0 accent-[#f43f83] outline-none" />{l}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
        {home ? (
          <>
            {field("name", "Full name", { required: true, auto: "name", wide: true })}
            {field("phone", "Phone number", { required: true, type: "tel", mode: "tel", auto: "tel" })}
            {field("zip", "ZIP code", { required: true, mode: "numeric", auto: "postal-code" })}
            {field("email", "Email address", { type: "email", mode: "email", auto: "email", wide: true })}
            {field("service", "Service", { options: services, value: services.some((s) => s.value === service0) ? service0 : "" })}
            {field("frequency", "How often", { options: FREQUENCY.residential })}
            {field("propertyType", "Property type", { options: PROPERTY.residential })}
            <div className="grid grid-cols-2 gap-3 [&_label_span]:hidden">
              {field("bedrooms", "Bedrooms", { options: ["Studio", "1", "2", "3", "4", "5 or more"] })}
              {field("bathrooms", "Bathrooms", { options: ["1", "1.5", "2", "2.5", "3", "4 or more"] })}
            </div>
            {field("message", "Anything else we should know?", { type: "textarea", wide: true, hint: "Pets, parking, rooms that need extra work, a date you have in mind." })}
          </>
        ) : (
          <>
            {field("name", "Contact name", { required: true, auto: "name" })}
            {field("company", "Company or HOA", { auto: "organization" })}
            {field("phone", "Phone number", { required: true, type: "tel", mode: "tel", auto: "tel" })}
            {field("email", "Email address", { required: true, type: "email", mode: "email", auto: "email" })}
            {field("location", "Property city or address", { required: true, wide: true })}
            {field("propertyType", "Property type", { options: PROPERTY.commercial })}
            {field("frequency", "How often", { options: FREQUENCY.commercial })}
            {field("size", "Approximate size", { wide: true, hint: "Square feet, number of units or number of floors." })}
            {field("message", "What do you need done?", { type: "textarea", wide: true })}
          </>
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech, filled in by simple bots */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true"><label>Leave this empty<input type="text" name="website_url" tabIndex={-1} autoComplete="off" /></label></div>

      {TURNSTILE && <><div className="cf-turnstile mt-6 min-h-[65px]" data-sitekey={TURNSTILE} data-theme="light" /><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" /></>}

      <div role="alert">
        {count > 0 && <p className="mt-6 border-l-[5px] border-action bg-blush px-4 py-3 font-medium">{count === 1 ? "One answer needs fixing." : `${count} answers need fixing.`}</p>}
        {failed && <p className="mt-6 border-l-[5px] border-action bg-blush px-4 py-3"><strong>{failed}</strong> You can also call <a href={phoneHref} className="link whitespace-nowrap">{phone}</a>.</p>}
      </div>

      <button type="submit" aria-disabled={busy} className="btn mt-6 w-full cursor-pointer !py-4 text-[1.08rem] aria-disabled:opacity-60">{busy ? "Sending…" : home ? "Send my quote request" : "Send commercial request"}</button>
      <p className="mt-4 text-[0.95rem] text-ink-soft">This is a request, not a booking. We’ll use your details only to reply to it. See our <a href="/privacy-policy/" className="link">privacy policy</a>.</p>
    </form>
  );
}
