import { useId, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Info, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { COMPANY, DISCLOSURE, getWhatsAppHref } from "@/components/site/site-data";
import { enquirySchema, SERVICE_OPTIONS, type EnquiryValues } from "@/components/site/site-enquiry-schema";

export function SectionEyebrow({ children }: { children: string }) {
  return <p className="eyebrow">{children}</p>;
}

export function ArrowLink({ to, children }: { to: "/about" | "/internet" | "/cable-tv" | "/contact" | "/faq" | "/"; children: string }) {
  return (
    <Link className="text-link" to={to}>
      <span>{children}</span><ArrowRight aria-hidden="true" />
    </Link>
  );
}

export function Disclosure({ className = "" }: { className?: string }) {
  return (
    <aside aria-label="Disclosure" className={`disclosure ${className}`}>
      <Info aria-hidden="true" />
      <p>{DISCLOSURE}</p>
    </aside>
  );
}

export function WhatsAppAction({ label = "Continue in WhatsApp" }: { label?: string }) {
  const href = getWhatsAppHref(`Hello ${COMPANY.name}, I would like some help with my home internet or TV setup.`);

  return (
    <Button asChild variant="outline">
      <a href={href} rel="noreferrer" target="_blank">
        <MessageCircle aria-hidden="true" /> {label} <ArrowUpRight aria-hidden="true" />
      </a>
    </Button>
  );
}

type EnquiryFormProps = {
  title: string;
  description: string;
  submitLabel?: string;
  compact?: boolean;
  initialMessage?: string;
  initialService?: EnquiryValues["service"];
  id?: string;
};

const emptyValues: EnquiryValues = {
  service: "internet",
  name: "",
  email: "",
  phone: "",
  area: "",
  message: "",
};

export function EnquiryForm({
  title,
  description,
  submitLabel = "Request Help",
  compact = false,
  initialMessage = "",
  initialService = "internet",
  id: sectionId,
}: EnquiryFormProps) {
  const id = useId();
  const [values, setValues] = useState<EnquiryValues>({ ...emptyValues, service: initialService, message: initialMessage });
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryValues, string>>>({});
  const [draftHref, setDraftHref] = useState<string | null>(null);

  function update(field: keyof EnquiryValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = enquirySchema.safeParse(values);

    if (!result.success) {
      const nextErrors: Partial<Record<keyof EnquiryValues, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && field in emptyValues) {
          const key = field as keyof EnquiryValues;
          if (!nextErrors[key]) nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      setDraftHref(null);
      return;
    }

    const serviceLabel = SERVICE_OPTIONS.find((o) => o.value === result.data.service)?.label;
    const message = [
      `Service: ${serviceLabel}`,
      `Name: ${result.data.name}`,
      `Email: ${result.data.email}`,
      `Phone: ${result.data.phone || "Not provided"}`,
      `Area: ${result.data.area}`,
      "",
      result.data.message,
    ].join("\n");
    const subject = encodeURIComponent(`Service enquiry from ${result.data.name}`);
    setDraftHref(`mailto:${COMPANY.email}?subject=${subject}&body=${encodeURIComponent(message)}`);
  }

  if (draftHref) {
    return (
      <section aria-live="polite" className="form-confirmation" role="status">
        <h3>Your enquiry is ready</h3>
        <p>Your email app will open with these details. Nothing is sent by this website; you choose whether to send the message.</p>
        <div className="form-confirmation-actions">
          <Button asChild>
            <a href={draftHref}>Open email draft <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          <Button onClick={() => setDraftHref(null)} type="button" variant="outline">Edit enquiry</Button>
        </div>
      </section>
    );
  }

  const fieldId = (field: keyof EnquiryValues) => `${id}-${field}`;
  const fieldError = (field: keyof EnquiryValues) => {
    const error = errors[field];
    return error ? <p className="field-error" id={`${fieldId(field)}-error`} role="alert">{error}</p> : null;
  };

  return (
    <form id={sectionId} className={`enquiry-form${compact ? " is-compact" : ""}`} noValidate onSubmit={handleSubmit}>
      <div className="enquiry-form-heading">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="form-fields">
        <div className="form-field form-field--wide">
          <Label htmlFor={fieldId("service")}>I’m interested in</Label>
          <select
            className="form-select"
            id={fieldId("service")}
            name="service"
            onChange={(event) => update("service", event.currentTarget.value)}
            value={values.service}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <Label htmlFor={fieldId("name")}>Your name</Label>
          <Input
            autoComplete="name"
            id={fieldId("name")}
            maxLength={80}
            name="name"
            onChange={(event) => update("name", event.currentTarget.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${fieldId("name")}-error` : undefined}
            value={values.name}
          />
          {fieldError("name")}
        </div>
        <div className="form-field">
          <Label htmlFor={fieldId("email")}>Email address</Label>
          <Input
            autoComplete="email"
            id={fieldId("email")}
            maxLength={255}
            name="email"
            onChange={(event) => update("email", event.currentTarget.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${fieldId("email")}-error` : undefined}
            type="email"
            value={values.email}
          />
          {fieldError("email")}
        </div>
        <div className="form-field">
          <Label htmlFor={fieldId("phone")}>Phone number <span>(optional)</span></Label>
          <Input
            autoComplete="tel"
            id={fieldId("phone")}
            maxLength={25}
            name="phone"
            onChange={(event) => update("phone", event.currentTarget.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${fieldId("phone")}-error` : undefined}
            type="tel"
            value={values.phone}
          />
          {fieldError("phone")}
        </div>
        <div className="form-field">
          <Label htmlFor={fieldId("area")}>ZIP or postal code</Label>
          <Input
            autoComplete="postal-code"
            id={fieldId("area")}
            maxLength={100}
            name="area"
            onChange={(event) => update("area", event.currentTarget.value)}
            aria-invalid={Boolean(errors.area)}
            aria-describedby={errors.area ? `${fieldId("area")}-error` : undefined}
            value={values.area}
          />
          {fieldError("area")}
        </div>
        <div className="form-field form-field--wide">
          <Label htmlFor={fieldId("message")}>How can we help?</Label>
          <Textarea
            id={fieldId("message")}
            maxLength={1200}
            name="message"
            onChange={(event) => update("message", event.currentTarget.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${fieldId("message")}-error` : undefined}
            value={values.message}
          />
          {fieldError("message")}
        </div>
      </div>
      <div className="form-actions">
        <Button type="submit">{submitLabel} <ArrowRight aria-hidden="true" /></Button>
      </div>
      <p className="form-disclaimer">Your email app prepares the message; it is sent only if you choose to send it. Please never include passwords or payment details.</p>
    </form>
  );
}