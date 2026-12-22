"use client";

import { FormEvent, useRef, useState } from "react";
import { MailIcon, WhatsAppIcon } from "@/components/Icons";
import { validateContact, type FieldErrors } from "@/lib/enquiries";
import { SERVICE_NAMES } from "@/lib/services";
import { SITE_CONFIG } from "@/lib/site";

export default function ContactForm() {
  const loadedAtRef = useRef<number>(Date.now());
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    serviceRequired: "",
    message: "",
    companyWebsite: "", // honeypot
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverResponse, setServerResponse] = useState<{
    status: "idle" | "delivered" | "manual_dispatch" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const buildSummaryText = () =>
    `Hello YOUNG KONCEPT,\n\nName: ${formData.fullName || "N/A"}\nEmail: ${
      formData.email || "N/A"
    }\nPhone: ${formData.phone || "N/A"}\nSubject: ${
      formData.subject || "General Enquiry"
    }\nService Required: ${formData.serviceRequired || "N/A"}\n\nMessage:\n${
      formData.message || "N/A"
    }`;

  const getWhatsAppUrl = () =>
    `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      buildSummaryText()
    )}`;

  const getMailtoUrl = () =>
    `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `[Website Enquiry] ${formData.subject || "General Enquiry"}`
    )}&body=${encodeURIComponent(buildSummaryText())}`;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setServerResponse({ status: "idle", message: "" });

    const validationErrors = validateContact(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerResponse({
          status: "error",
          message:
            data.error ||
            "Please review your enquiry details and try again.",
        });
        return;
      }

      if (data.delivered) {
        setServerResponse({ status: "delivered", message: data.message });
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          subject: "",
          serviceRequired: "",
          message: "",
          companyWebsite: "",
        });
      } else {
        setServerResponse({
          status: "manual_dispatch",
          message: data.message,
        });
      }
    } catch {
      setServerResponse({
        status: "error",
        message:
          "A network error occurred. Please try again or reach us directly via WhatsApp or email.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Honeypot field for automated spam filtering */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company-website">Website</label>
        <input
          id="contact-company-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.companyWebsite}
          onChange={(e) =>
            setFormData({ ...formData, companyWebsite: e.target.value })
          }
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-sm font-medium text-forest"
          >
            Full Name <span className="text-emerald-dark">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "contact-fullName-err" : undefined}
            value={formData.fullName}
            onChange={(e) => {
              setFormData({ ...formData, fullName: e.target.value });
              if (errors.fullName) setErrors({ ...errors, fullName: "" });
            }}
            placeholder="Your full name"
            className="mt-2 w-full rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white"
          />
          {errors.fullName && (
            <p
              id="contact-fullName-err"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-forest"
          >
            Email Address <span className="text-emerald-dark">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-err" : undefined}
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: "" });
            }}
            placeholder="you@organisation.com"
            className="mt-2 w-full rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white"
          />
          {errors.email && (
            <p
              id="contact-email-err"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-forest"
          >
            Phone Number <span className="text-emerald-dark">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-err" : undefined}
            value={formData.phone}
            onChange={(e) => {
              setFormData({ ...formData, phone: e.target.value });
              if (errors.phone) setErrors({ ...errors, phone: "" });
            }}
            placeholder="+233 XX XXX XXXX"
            className="mt-2 w-full rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white"
          />
          {errors.phone && (
            <p
              id="contact-phone-err"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-medium text-forest"
          >
            Service Required <span className="text-emerald-dark">*</span>
          </label>
          <select
            id="contact-service"
            name="serviceRequired"
            required
            aria-invalid={Boolean(errors.serviceRequired)}
            aria-describedby={
              errors.serviceRequired ? "contact-service-err" : undefined
            }
            value={formData.serviceRequired}
            onChange={(e) => {
              setFormData({ ...formData, serviceRequired: e.target.value });
              if (errors.serviceRequired)
                setErrors({ ...errors, serviceRequired: "" });
            }}
            className="mt-2 w-full rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-forest focus:bg-white"
          >
            <option value="">Select a service</option>
            {SERVICE_NAMES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
            <option value="Multiple Services / Custom Package">
              Multiple Services / Custom Package
            </option>
            <option value="General Enquiry">General Enquiry</option>
          </select>
          {errors.serviceRequired && (
            <p
              id="contact-service-err"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.serviceRequired}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-sm font-medium text-forest"
        >
          Subject <span className="text-emerald-dark">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "contact-subject-err" : undefined}
          value={formData.subject}
          onChange={(e) => {
            setFormData({ ...formData, subject: e.target.value });
            if (errors.subject) setErrors({ ...errors, subject: "" });
          }}
          placeholder="How can we assist you?"
          className="mt-2 w-full rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white"
        />
        {errors.subject && (
          <p
            id="contact-subject-err"
            role="alert"
            className="mt-1.5 text-xs font-medium text-red-700"
          >
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-forest"
        >
          Message <span className="text-emerald-dark">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-err" : undefined}
          value={formData.message}
          onChange={(e) => {
            setFormData({ ...formData, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: "" });
          }}
          placeholder="Tell us about your project, timelines, or questions..."
          className="mt-2 w-full resize-y rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white"
        />
        {errors.message && (
          <p
            id="contact-message-err"
            role="alert"
            className="mt-1.5 text-xs font-medium text-red-700"
          >
            {errors.message}
          </p>
        )}
      </div>

      {/* Live status feedback */}
      <div aria-live="polite">
        {serverResponse.status === "delivered" && (
          <div className="rounded-sm border border-emerald-700/30 bg-emerald-50 p-4 text-sm text-emerald-900">
            {serverResponse.message}
          </div>
        )}

        {serverResponse.status === "manual_dispatch" && (
          <div className="space-y-4 rounded-sm border border-emerald-brand bg-ivory p-5 text-sm text-forest">
            <p className="leading-relaxed">{serverResponse.message}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-4 py-2.5 text-xs"
              >
                <WhatsAppIcon className="h-4 w-4 text-leaf" />
                Send via WhatsApp Now
              </a>
              <a
                href={getMailtoUrl()}
                className="btn-outline px-4 py-2.5 text-xs"
              >
                <MailIcon className="h-4 w-4" />
                Open in Email Client
              </a>
            </div>
          </div>
        )}

        {serverResponse.status === "error" && (
          <div
            role="alert"
            className="rounded-sm border border-red-300 bg-red-50 p-4 text-sm text-red-800"
          >
            {serverResponse.message}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Submitting Enquiry..." : "Send Enquiry"}
        </button>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline flex-1"
        >
          <WhatsAppIcon className="h-4 w-4 text-emerald-dark" />
          Message on WhatsApp
        </a>
      </div>
    </form>
  );
}
