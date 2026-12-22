"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MailIcon, WhatsAppIcon } from "@/components/Icons";
import { validateQuote, type FieldErrors } from "@/lib/enquiries";
import { SERVICE_NAMES } from "@/lib/services";
import { SITE_CONFIG } from "@/lib/site";

export default function QuoteForm() {
  const searchParams = useSearchParams();
  const loadedAtRef = useRef<number>(Date.now());

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    telephone: "",
    companyName: "",
    serviceRequired: "",
    projectDescription: "",
    estimatedBudget: "",
    preferredProjectDate: "",
    additionalInformation: "",
    companyWebsite: "", // honeypot
  });

  useEffect(() => {
    const presetService = searchParams.get("service");
    if (presetService) {
      const matched = SERVICE_NAMES.find(
        (s) => s.toLowerCase() === presetService.toLowerCase()
      );
      setFormData((prev) => ({
        ...prev,
        serviceRequired: matched || presetService,
      }));
    }
  }, [searchParams]);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverResponse, setServerResponse] = useState<{
    status: "idle" | "delivered" | "manual_dispatch" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const buildSummaryText = () =>
    `Hello YOUNG KONCEPT, I would like to request a quotation.\n\nFull Name: ${
      formData.fullName || "N/A"
    }\nEmail: ${formData.email || "N/A"}\nTelephone: ${
      formData.telephone || "N/A"
    }\nCompany Name: ${
      formData.companyName || "Not specified"
    }\nService Required: ${
      formData.serviceRequired || "N/A"
    }\nPreferred Project Date: ${
      formData.preferredProjectDate || "N/A"
    }\nEstimated Budget: ${
      formData.estimatedBudget || "Not specified"
    }\n\nProject Description:\n${
      formData.projectDescription || "N/A"
    }\n\nAdditional Information:\n${formData.additionalInformation || "None"}`;

  const getWhatsAppUrl = () =>
    `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      buildSummaryText()
    )}`;

  const getMailtoUrl = () =>
    `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `[Quotation Request] ${formData.serviceRequired || "Creative Services"}`
    )}&body=${encodeURIComponent(buildSummaryText())}`;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setServerResponse({ status: "idle", message: "" });

    const validationErrors = validateQuote(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/quote", {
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
            "Please review the highlighted fields and try again.",
        });
        return;
      }

      if (data.delivered) {
        setServerResponse({ status: "delivered", message: data.message });
        setFormData({
          fullName: "",
          email: "",
          telephone: "",
          companyName: "",
          serviceRequired: "",
          projectDescription: "",
          estimatedBudget: "",
          preferredProjectDate: "",
          additionalInformation: "",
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
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="quote-company-website">Website</label>
        <input
          id="quote-company-website"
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
            htmlFor="quote-fullName"
            className="block text-sm font-medium text-forest"
          >
            Full Name <span className="text-emerald-dark">*</span>
          </label>
          <input
            id="quote-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "quote-fullName-err" : undefined}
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
              id="quote-fullName-err"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-email"
            className="block text-sm font-medium text-forest"
          >
            Email <span className="text-emerald-dark">*</span>
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "quote-email-err" : undefined}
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
              id="quote-email-err"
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
            htmlFor="quote-telephone"
            className="block text-sm font-medium text-forest"
          >
            Telephone <span className="text-emerald-dark">*</span>
          </label>
          <input
            id="quote-telephone"
            name="telephone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.telephone)}
            aria-describedby={
              errors.telephone ? "quote-telephone-err" : undefined
            }
            value={formData.telephone}
            onChange={(e) => {
              setFormData({ ...formData, telephone: e.target.value });
              if (errors.telephone) setErrors({ ...errors, telephone: "" });
            }}
            placeholder="+233 XX XXX XXXX"
            className="mt-2 w-full rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white"
          />
          {errors.telephone && (
            <p
              id="quote-telephone-err"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.telephone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-companyName"
            className="block text-sm font-medium text-forest"
          >
            Company Name{" "}
            <span className="text-xs font-normal text-charcoal-muted">
              (optional)
            </span>
          </label>
          <input
            id="quote-companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            value={formData.companyName}
            onChange={(e) =>
              setFormData({ ...formData, companyName: e.target.value })
            }
            placeholder="Your organisation or brand"
            className="mt-2 w-full rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-service"
            className="block text-sm font-medium text-forest"
          >
            Service Required <span className="text-emerald-dark">*</span>
          </label>
          <select
            id="quote-service"
            name="serviceRequired"
            required
            aria-invalid={Boolean(errors.serviceRequired)}
            aria-describedby={
              errors.serviceRequired ? "quote-service-err" : undefined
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
            <option value="Integrated Multi-Service Package">
              Integrated Multi-Service Package
            </option>
          </select>
          {errors.serviceRequired && (
            <p
              id="quote-service-err"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.serviceRequired}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-date"
            className="block text-sm font-medium text-forest"
          >
            Preferred Project Date <span className="text-emerald-dark">*</span>
          </label>
          <input
            id="quote-date"
            name="preferredProjectDate"
            type="date"
            required
            aria-invalid={Boolean(errors.preferredProjectDate)}
            aria-describedby={
              errors.preferredProjectDate ? "quote-date-err" : undefined
            }
            value={formData.preferredProjectDate}
            onChange={(e) => {
              setFormData({
                ...formData,
                preferredProjectDate: e.target.value,
              });
              if (errors.preferredProjectDate)
                setErrors({ ...errors, preferredProjectDate: "" });
            }}
            className="mt-2 w-full rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-forest focus:bg-white"
          />
          {errors.preferredProjectDate && (
            <p
              id="quote-date-err"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.preferredProjectDate}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="quote-budget"
          className="block text-sm font-medium text-forest"
        >
          Estimated Budget{" "}
          <span className="text-xs font-normal text-charcoal-muted">
            (optional)
          </span>
        </label>
        <input
          id="quote-budget"
          name="estimatedBudget"
          type="text"
          value={formData.estimatedBudget}
          onChange={(e) =>
            setFormData({ ...formData, estimatedBudget: e.target.value })
          }
          placeholder="e.g. Approximate range or 'To be discussed'"
          className="mt-2 w-full rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white"
        />
      </div>

      <div>
        <label
          htmlFor="quote-description"
          className="block text-sm font-medium text-forest"
        >
          Project Description <span className="text-emerald-dark">*</span>
        </label>
        <textarea
          id="quote-description"
          name="projectDescription"
          rows={5}
          required
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={
            errors.projectDescription ? "quote-description-err" : undefined
          }
          value={formData.projectDescription}
          onChange={(e) => {
            setFormData({ ...formData, projectDescription: e.target.value });
            if (errors.projectDescription)
              setErrors({ ...errors, projectDescription: "" });
          }}
          placeholder="Outline your deliverables, quantities (for print), location (for shoots), or campaign goals..."
          className="mt-2 w-full resize-y rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white"
        />
        {errors.projectDescription && (
          <p
            id="quote-description-err"
            role="alert"
            className="mt-1.5 text-xs font-medium text-red-700"
          >
            {errors.projectDescription}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="quote-additional"
          className="block text-sm font-medium text-forest"
        >
          Additional Information{" "}
          <span className="text-xs font-normal text-charcoal-muted">
            (optional)
          </span>
        </label>
        <textarea
          id="quote-additional"
          name="additionalInformation"
          rows={3}
          value={formData.additionalInformation}
          onChange={(e) =>
            setFormData({ ...formData, additionalInformation: e.target.value })
          }
          placeholder="Any reference links, delivery deadlines, or special finishing notes..."
          className="mt-2 w-full resize-y rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white"
        />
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
                Send Quotation Brief via WhatsApp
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
          {submitting ? "Submitting Quotation Request..." : "Request a Quotation"}
        </button>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline flex-1"
        >
          <WhatsAppIcon className="h-4 w-4 text-emerald-dark" />
          Send via WhatsApp
        </a>
      </div>
    </form>
  );
}
