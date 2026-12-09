"use client";

import { getDialCode, INDUSTRY_OTHER, industries, leadFormSchema, needs } from "@easync/shared";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { CountrySelect } from "@/components/v2/CountrySelect";
import { THANK_YOU_NAME_KEY } from "@/components/v2/FormThankYou";
import { RopeLabel } from "@/components/v2/Pill";
import { readAttribution } from "@/lib/attribution";

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
const CLIENT_EVENT_KEY = "easync_client_event_id";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const initialValues = {
  name: "",
  email: "",
  designation: "",
  company: "",
  phone: "",
  country: "",
  industry: "",
  industryOther: "",
  need: "",
};

const control =
  "w-full min-w-0 rounded-2xl border bg-[#f0f0f0] px-3.5 py-3 text-[0.95rem] leading-normal font-normal text-[#111111] outline-none";

export function Form({
  id = "consult",
  fieldPrefix = "f",
  compact = false,
  elevated = false,
}: {
  id?: string;
  fieldPrefix?: string;
  compact?: boolean;
  elevated?: boolean;
}) {
  const router = useRouter();
  const [tried, setTried] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [serverFields, setServerFields] = useState<Record<string, string>>({});
  const clientEventId = useRef("");
  const lock = useRef(false);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState(initialValues);

  const dialCode = getDialCode(values.country);
  const normalizedValues =
    dialCode && values.phone.trim() === dialCode ? { ...values, phone: "" } : values;

  const parsed = leadFormSchema.safeParse(normalizedValues);

  function message(path: string) {
    if (serverFields[path]) return serverFields[path];
    if (!tried) return undefined;
    if (parsed.success) return undefined;
    return parsed.error.issues.find((issue) => issue.path[0] === path)?.message;
  }

  function update(key: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setServerFields((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    setTried(true);
    setFormError(null);

    const validation = leadFormSchema.safeParse(normalizedValues);
    if (!validation.success) return;
    if (!apiBase) {
      setFormError("The consultation form is not configured.");
      return;
    }

    if (!clientEventId.current) {
      try {
        clientEventId.current = window.sessionStorage.getItem(CLIENT_EVENT_KEY) || "";
      } catch {
        // Ignore storage errors.
      }
      if (!clientEventId.current) {
        clientEventId.current = crypto.randomUUID();
        try {
          window.sessionStorage.setItem(CLIENT_EVENT_KEY, clientEventId.current);
        } catch {
          // Ignore storage errors.
        }
      }
    }
    lock.current = true;
    setSubmitting(true);
    let stored = false;
    try {
      const attribution = readAttribution(window.location.search, window.location.href, document.referrer);
      const companyWebsite = honeypotRef.current?.value ?? "";
      const response = await fetch(`${apiBase}/v1/leads`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...normalizedValues,
          companyWebsite,
          clientEventId: clientEventId.current,
          attribution,
        }),
      });
      const payload = (await response.json().catch(() => null)) as {
        id?: string;
        error?: { code?: string; fields?: Record<string, string> };
      } | null;

      if ((response.status === 201 || response.status === 200) && payload?.id) {
        stored = true;
        window.fbq?.("track", "Lead", {}, { eventID: clientEventId.current });
        try {
          window.sessionStorage.removeItem(CLIENT_EVENT_KEY);
        } catch {
          // Ignore storage errors.
        }
        try {
          window.sessionStorage.setItem(THANK_YOU_NAME_KEY, normalizedValues.name);
        } catch {
          // Ignore storage errors.
        }
        router.push("/thankyou");
        return;
      }
      if (response.status === 422 && payload?.error?.fields) {
        setServerFields(payload.error.fields);
        return;
      }
      if (response.status === 429) {
        setFormError("Too many submissions. Please wait a minute and try again.");
        return;
      }
      setFormError("Something went wrong. Please try again.");
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      if (!stored) lock.current = false;
      setSubmitting(false);
    }
  }

  const columns = compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2";

  return (
    <form id={id} noValidate onSubmit={onSubmit} className="relative text-[#111111]">
      <div className="v2-honeypot" aria-hidden="true">
        <label htmlFor={`${fieldPrefix}-company-website`}>Company website</label>
        <input
          ref={honeypotRef}
          id={`${fieldPrefix}-company-website`}
          name={`_${fieldPrefix}_hp`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
          readOnly
          onFocus={(event) => event.currentTarget.removeAttribute("readonly")}
        />
      </div>
      <h2 className={elevated ? "v2-hero-form-title m-0 font-normal" : "m-0 text-[1.85rem] leading-[1.05] font-normal tracking-[-0.03em]"}>
        Plan your India entry
      </h2>
      <p className={elevated ? "v2-hero-form-lede m-0" : "mt-2 mb-5 text-[0.95rem] leading-relaxed text-[#111111]"}>
        Tell us what you&apos;re setting up. A senior advisor will reply within one business day.
      </p>
      <div className={`grid ${elevated ? "gap-3.5" : "gap-3"} ${columns}`}>
        <Field id={`${fieldPrefix}-name`} label="Full name" required elevated={elevated} bad={Boolean(message("name"))} message={message("name")}>
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Jane Carter"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(message("name"))}
            className={fieldClass(Boolean(message("name")), elevated)}
          />
        </Field>
        <Field id={`${fieldPrefix}-email`} label="Work email" required elevated={elevated} bad={Boolean(message("email"))} message={message("email")}>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="jane@company.com"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(message("email"))}
            className={fieldClass(Boolean(message("email")), elevated)}
          />
        </Field>
        <Field id={`${fieldPrefix}-designation`} label="Designation" required elevated={elevated} bad={Boolean(message("designation"))} message={message("designation")}>
          <input
            name="designation"
            type="text"
            autoComplete="organization-title"
            required
            placeholder="CEO, Founder, Finance Director"
            value={values.designation}
            onChange={(event) => update("designation", event.target.value)}
            aria-invalid={Boolean(message("designation"))}
            className={fieldClass(Boolean(message("designation")), elevated)}
          />
        </Field>
        <Field id={`${fieldPrefix}-company`} label="Company" required elevated={elevated} bad={Boolean(message("company"))} message={message("company")}>
          <input
            name="company"
            type="text"
            autoComplete="organization"
            required
            placeholder="Company name"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            aria-invalid={Boolean(message("company"))}
            className={fieldClass(Boolean(message("company")), elevated)}
          />
        </Field>
        <Field
          id={`${fieldPrefix}-phone`}
          elevated={elevated}
          bad={Boolean(message("phone"))}
          message={message("phone")}
          label={
            <>
              Phone <span className="text-[#111111]">(optional)</span>
            </>
          }
        >
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (555) 000-0000"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(message("phone"))}
            className={fieldClass(Boolean(message("phone")), elevated)}
          />
        </Field>
        <Field id={`${fieldPrefix}-country`} label="Country" required elevated={elevated} bad={Boolean(message("country"))} message={message("country")}>
          <CountrySelect
            id={`${fieldPrefix}-country-control`}
            value={values.country}
            onChange={(code) => {
              update("country", code);
              const nextDial = getDialCode(code);
              const trimmedPhone = values.phone.trim();
              if (trimmedPhone === "" || (dialCode && trimmedPhone === dialCode)) {
                update("phone", nextDial ? `${nextDial} ` : "");
              }
            }}
            invalid={Boolean(message("country"))}
            className={fieldClass(Boolean(message("country")), elevated)}
          />
        </Field>
        <Field
          id={`${fieldPrefix}-industry`}
          elevated={elevated}
          full={values.industry !== INDUSTRY_OTHER}
          label={
            <>
              Industry <span className="text-[#111111]">(optional)</span>
            </>
          }
        >
          <div className="relative">
            <select
              name="industry"
              value={values.industry}
              onChange={(event) => {
                const next = event.target.value;
                update("industry", next);
                if (next !== INDUSTRY_OTHER) update("industryOther", "");
              }}
              className={`${fieldClass(false, elevated)} appearance-none ${values.industry ? "pr-16" : "pr-10"}`}
            >
              <option value="">Select one</option>
              {industries.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            {values.industry ? (
              <button
                type="button"
                onClick={() => {
                  update("industry", "");
                  update("industryOther", "");
                }}
                aria-label="Clear selected industry"
                className="absolute top-1/2 right-8 -translate-y-1/2 rounded p-1 text-[#525252] transition-colors hover:text-[#111111]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2" aria-hidden="true" />
          </div>
        </Field>
        {values.industry === INDUSTRY_OTHER ? (
          <Field id={`${fieldPrefix}-industry-other`} label="Specify industry" required elevated={elevated} bad={Boolean(message("industryOther"))} message={message("industryOther")}>
            <input
              name="industryOther"
              type="text"
              required
              placeholder="Your industry"
              value={values.industryOther}
              onChange={(event) => update("industryOther", event.target.value)}
              aria-invalid={Boolean(message("industryOther"))}
              className={fieldClass(Boolean(message("industryOther")), elevated)}
            />
          </Field>
        ) : null}
        <Field id={`${fieldPrefix}-need`} label="How can we help you ?" required elevated={elevated} full bad={Boolean(message("need"))} message={message("need")}>
          <div className="relative">
            <select
              name="need"
              required
              value={values.need}
              onChange={(event) => update("need", event.target.value)}
              aria-invalid={Boolean(message("need"))}
              className={`${fieldClass(Boolean(message("need")), elevated)} appearance-none pr-10`}
            >
              <option value="">Select one</option>
              {needs.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2" aria-hidden="true" />
          </div>
        </Field>
      </div>
      <button
        type="submit"
        disabled={submitting}
        aria-busy={submitting}
        className={`group relative flex w-full items-center justify-end rounded-full bg-[#d5360c] py-1.5 pr-1.5 pl-5 text-[0.95rem] leading-none text-white transition duration-200 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60 ${elevated ? "mt-5" : "mt-4"}`}
      >
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <RopeLabel>{submitting ? "Sending…" : "Request my consultation"}</RopeLabel>
        </span>
        <span className="relative z-10 grid size-9 place-items-center rounded-full bg-[#111111] text-[#f0f0f0] transition duration-200 group-hover:translate-x-0.5" aria-hidden="true">
          <ArrowUpRight size={16} strokeWidth={1.75} />
        </span>
      </button>
      {formError ? <p className="mt-3.5 text-center text-[0.8125rem] leading-snug text-[#d5360c]">{formError}</p> : null}
      <p className={elevated ? "v2-hero-form-foot m-0 text-center" : "mt-3.5 mb-0 text-center text-[0.8125rem] leading-normal text-[#111111]"}>
        Free, no-obligation call · Your details stay confidential ·{" "}
        <a href="/privacy" className={elevated ? undefined : "text-[#111111] underline underline-offset-2"}>
          Privacy policy
        </a>
      </p>
    </form>
  );
}

function fieldClass(bad: boolean, elevated: boolean) {
  if (elevated) {
    return `v2-field-control w-full min-w-0 rounded-2xl border px-3.5 py-3 text-[0.95rem] leading-normal text-[#111111] outline-none ${bad ? "!border-2 !border-[#d5360c]" : ""}`;
  }
  return `${control} ${bad ? "border-2 border-[#d5360c]" : "border-[#111111]"}`;
}

function RequiredMark() {
  return (
    <span className="font-semibold text-[#d5360c]" aria-hidden="true">
      {" "}
      *
    </span>
  );
}

function Field({
  id,
  label,
  children,
  full = false,
  bad = false,
  message,
  elevated = false,
  required = false,
}: {
  id: string;
  label: React.ReactNode;
  children: React.ReactNode;
  full?: boolean;
  bad?: boolean;
  message?: string;
  elevated?: boolean;
  required?: boolean;
}) {
  return (
    <label id={id} className={`flex min-w-0 flex-col gap-1.5 text-sm leading-snug ${full ? "col-span-full" : ""}`}>
      <span className={elevated ? "v2-field-label" : undefined}>
        {label}
        {required ? <RequiredMark /> : null}
      </span>
      {children}
      {bad && message ? <span className="text-[0.8125rem] leading-snug text-[#d5360c]">{message}</span> : null}
    </label>
  );
}
