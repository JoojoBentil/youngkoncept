"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowRightIcon,
  CheckIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  BOOKING_SERVICES,
  DESIGN_TYPES,
  ESTIMATED_BUDGET_OPTIONS,
  getBookingServiceTitle,
  normalizeServiceSlug,
  PHOTOGRAPHY_DURATION_OPTIONS,
  PHOTOGRAPHY_TYPES,
  PREFERRED_CONTACT_METHODS,
  VIDEO_DURATION_OPTIONS,
  VIDEO_TYPES,
  type BookingServiceSlug,
  type CustomerInfo,
  type GraphicDesignRequirements,
  type PhotographyRequirements,
  type PreferredContactMethod,
  type VideographyRequirements,
} from "@/lib/booking-types";
import {
  validateAttachment,
  validateCustomerStep,
  validateRequirementsStep,
} from "@/lib/booking-validation";
import type { FieldErrors } from "@/lib/enquiries";
import { SITE_CONFIG } from "@/lib/site";

const STEPS = [
  { number: 1, label: "Select Service" },
  { number: 2, label: "Your Details" },
  { number: 3, label: "Project Brief" },
  { number: 4, label: "Review & Submit" },
] as const;

const INPUT_CLASS =
  "mt-2 w-full rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 transition-colors focus:border-forest focus:bg-white";

function createSubmissionToken(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `yk-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

const INITIAL_CUSTOMER: CustomerInfo = {
  fullName: "",
  email: "",
  phone: "",
  companyOrganisation: "",
  preferredContactMethod: "Email",
  country: "United Kingdom",
  city: "London",
};

const INITIAL_PHOTOGRAPHY: PhotographyRequirements = {
  photographyType: "",
  preferredDate: "",
  alternativeDate: "",
  preferredStartTime: "",
  location: "",
  estimatedDuration: "",
  numberOfPeople: "",
  requirements: "",
  estimatedBudget: "",
  additionalNotes: "",
};

const INITIAL_VIDEOGRAPHY: VideographyRequirements = {
  videoType: "",
  preferredDate: "",
  alternativeDate: "",
  location: "",
  expectedVideoDuration: "",
  requirements: "",
  estimatedBudget: "",
  additionalNotes: "",
};

const INITIAL_GRAPHIC_DESIGN: GraphicDesignRequirements = {
  designType: "",
  projectDescription: "",
  preferredDeliveryDate: "",
  numberOfDesignItems: "",
  hasExistingBrandIdentity: "",
  hasReferenceImages: "",
  estimatedBudget: "",
  additionalNotes: "",
};

interface SuccessResult {
  bookingReference: string;
  serviceLabel: string;
  fullName: string;
  email: string;
  createdAt: string;
  emailConfigured: boolean;
  customerEmailSent: boolean;
}

export default function BookingWizard() {
  const searchParams = useSearchParams();
  const loadedAtRef = useRef<number>(Date.now());
  const submissionTokenRef = useRef<string>(createSubmissionToken());
  const wizardTopRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<BookingServiceSlug | "">("");
  const [customer, setCustomer] = useState<CustomerInfo>(INITIAL_CUSTOMER);
  const [photoReq, setPhotoReq] = useState<PhotographyRequirements>(INITIAL_PHOTOGRAPHY);
  const [videoReq, setVideoReq] = useState<VideographyRequirements>(INITIAL_VIDEOGRAPHY);
  const [designReq, setDesignReq] = useState<GraphicDesignRequirements>(INITIAL_GRAPHIC_DESIGN);
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [confirmAccuracy, setConfirmAccuracy] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState<SuccessResult | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Preselect service from query string (?service=photography|videography|graphic-design)
  useEffect(() => {
    const preset = normalizeServiceSlug(searchParams.get("service"));
    if (preset) {
      setSelectedService(preset);
    }
  }, [searchParams]);

  const scrollToTop = () => {
    wizardTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const getActiveRequirements = (): Record<string, string> => {
    if (selectedService === "photography") {
      return photoReq as unknown as Record<string, string>;
    }
    if (selectedService === "videography") {
      return videoReq as unknown as Record<string, string>;
    }
    return designReq as unknown as Record<string, string>;
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (!file) {
      setReferenceFile(null);
      clearError("referenceFile");
      return;
    }

    const validationError = validateAttachment(file.name, file.type, file.size);
    if (validationError) {
      setReferenceFile(null);
      setErrors((prev) => ({ ...prev, referenceFile: validationError }));
      event.target.value = "";
      return;
    }

    clearError("referenceFile");
    setReferenceFile(file);
  };

  const handleNext = () => {
    setSubmitError("");

    if (step === 1) {
      if (!selectedService) {
        setErrors({ service: "Please select a service to continue." });
        return;
      }
      setErrors({});
      setStep(2);
      scrollToTop();
      return;
    }

    if (step === 2) {
      const stepErrors = validateCustomerStep(customer);
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        return;
      }
      setErrors({});
      setStep(3);
      scrollToTop();
      return;
    }

    if (step === 3) {
      const stepErrors = validateRequirementsStep(
        selectedService,
        getActiveRequirements()
      );
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        return;
      }
      setErrors({});
      setStep(4);
      scrollToTop();
    }
  };

  const handleBack = () => {
    setSubmitError("");
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
    scrollToTop();
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting || success) return;

    setSubmitError("");
    const finalErrors: FieldErrors = {};
    if (!confirmAccuracy) {
      finalErrors.confirmAccuracy =
        "Please confirm that the information provided is accurate.";
    }
    if (!acceptPrivacy) {
      finalErrors.acceptPrivacy =
        "Please accept the privacy notice before submitting your enquiry.";
    }

    if (Object.keys(finalErrors).length > 0) {
      setErrors(finalErrors);
      return;
    }

    if (!selectedService) {
      setStep(1);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        service: selectedService,
        customer,
        requirements: getActiveRequirements(),
        confirmAccuracy,
        acceptPrivacy,
        submissionToken: submissionTokenRef.current,
        companyWebsite,
        formLoadedAt: loadedAtRef.current,
      };

      let response: Response;
      if (referenceFile) {
        const formData = new FormData();
        formData.append("payload", JSON.stringify(payload));
        formData.append("referenceFile", referenceFile);
        response = await fetch("/api/bookings", {
          method: "POST",
          body: formData,
        });
      } else {
        response = await fetch("/api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setSubmitError(
          data.error ||
            "Please review your booking details and try again."
        );
        return;
      }

      setSuccess({
        bookingReference: data.booking.bookingReference,
        serviceLabel: data.booking.serviceLabel,
        fullName: data.booking.fullName,
        email: data.booking.email,
        createdAt: data.booking.createdAt,
        emailConfigured: Boolean(data.emailStatus?.configured),
        customerEmailSent: Boolean(data.emailStatus?.customerEmailSent),
      });
      scrollToTop();
    } catch {
      setSubmitError(
        "A network error occurred while submitting your enquiry. Please try again or reach our studio directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const copyReference = async () => {
    if (!success) return;
    try {
      await navigator.clipboard.writeText(success.bookingReference);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    } catch {
      // Clipboard API may be restricted in some browsers
    }
  };

  // -------------------------------------------------------------------------
  // SUCCESS SCREEN
  // -------------------------------------------------------------------------
  if (success) {
    const submittedFormatted = new Date(success.createdAt).toLocaleString(
      "en-GB",
      {
        dateStyle: "long",
        timeStyle: "short",
      }
    );

    const whatsappSummary = `Hello Young Koncept, I have just submitted a ${success.serviceLabel} booking enquiry. Reference: ${success.bookingReference} (${success.fullName}).`;

    return (
      <div
        ref={wizardTopRef}
        className="mx-auto max-w-3xl rounded-xl border border-ivory-border bg-white p-8 shadow-editorial sm:p-12"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-leaf">
          <CheckIcon className="h-7 w-7" />
        </div>

        <p className="eyebrow mt-6">Enquiry Received</p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
          Thank You, {success.fullName}.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-charcoal">
          Thank you for choosing Young Koncept. Your enquiry has been
          successfully received. Our team will review your requirements and
          contact you shortly.
        </p>

        {/* Booking Reference Card */}
        <div className="mt-8 rounded-lg border border-emerald-brand/30 bg-ivory p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-editorial text-emerald-dark">
                Your Booking Reference
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold tracking-wide text-forest sm:text-3xl">
                {success.bookingReference}
              </p>
            </div>
            <button
              type="button"
              onClick={copyReference}
              className="btn-outline px-4 py-2 text-xs"
            >
              {copiedRef ? "Reference Copied" : "Copy Reference"}
            </button>
          </div>

          <div className="mt-5 grid gap-3 border-t border-ivory-border pt-4 text-sm text-charcoal-muted sm:grid-cols-2">
            <div>
              <span className="font-medium text-forest">Selected Service:</span>{" "}
              {success.serviceLabel}
            </div>
            <div>
              <span className="font-medium text-forest">Submitted:</span>{" "}
              {submittedFormatted}
            </div>
          </div>
        </div>

        {/* Non-Confirmation Notice */}
        <div className="mt-6 rounded-lg border border-ivory-border bg-ivory/50 p-5 text-sm leading-relaxed text-charcoal-muted">
          <p className="font-semibold text-forest">What Happens Next</p>
          <p className="mt-1.5">
            Please note that submitting this enquiry does not guarantee date
            availability or confirm a booking. Every project is manually
            reviewed by our London team before we arrange a consultation,
            prepare a tailored quotation, and issue written confirmation.
          </p>
          {success.emailConfigured && success.customerEmailSent ? (
            <p className="mt-2 text-emerald-dark">
              An acknowledgement email has been sent to{" "}
              <span className="font-medium">{success.email}</span>.
            </p>
          ) : (
            <p className="mt-2">
              Please keep your reference number{" "}
              <strong className="text-forest">{success.bookingReference}</strong>{" "}
              handy for your records. You may also message our studio on
              WhatsApp with your reference if you have urgent questions.
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/" className="btn-primary">
            Return to Homepage
          </Link>
          <Link href="/contact" className="btn-outline">
            Contact Young Koncept
          </Link>
          <a
            href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
              whatsappSummary
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-emerald-dark underline decoration-emerald-brand/50 underline-offset-4 hover:text-forest"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Share Reference on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // MULTI-STEP WIZARD
  // -------------------------------------------------------------------------
  const buildWhatsAppBookingUrl = (referenceCode?: string) => {
    const serviceTitle = selectedService
      ? getBookingServiceTitle(selectedService)
      : "Creative Project";
    const lines: string[] = [
      `Hello YOUNG KONCEPT, I would like to make a ${serviceTitle} booking enquiry.`,
    ];

    if (referenceCode) {
      lines.push(`Booking Reference: ${referenceCode}`);
    }

    lines.push("", `Service: ${serviceTitle}`);

    if (customer.fullName.trim()) lines.push(`Full Name: ${customer.fullName.trim()}`);
    if (customer.email.trim()) lines.push(`Email: ${customer.email.trim()}`);
    if (customer.phone.trim()) lines.push(`Phone: ${customer.phone.trim()}`);
    if (customer.companyOrganisation.trim()) {
      lines.push(`Company / Organisation: ${customer.companyOrganisation.trim()}`);
    }
    if (customer.city.trim() || customer.country.trim()) {
      lines.push(
        `Location: ${[customer.city.trim(), customer.country.trim()]
          .filter(Boolean)
          .join(", ")}`
      );
    }

    if (selectedService) {
      const reqEntries = Object.entries(getActiveRequirements()).filter(
        ([, val]) => Boolean(val && val.trim())
      );
      if (reqEntries.length > 0) {
        lines.push("", "Project Requirements:");
        for (const [key, val] of reqEntries) {
          const label = key
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (c) => c.toUpperCase());
          lines.push(`- ${label}: ${val.trim()}`);
        }
      }
    }

    if (referenceFile) {
      lines.push(`- Reference File: ${referenceFile.name} (I can share this in chat)`);
    }

    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const nextStepLabel =
    step === 1
      ? selectedService
        ? `Continue with ${getBookingServiceTitle(selectedService)}`
        : "Select a Service to Continue"
      : step === 2
      ? "Continue to Project Brief"
      : "Continue to Review";

  return (
    <div ref={wizardTopRef} className="space-y-8 pb-24 sm:pb-0">
      {/* Quick WhatsApp Booking Option */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-emerald-brand/30 bg-forest px-5 py-4 text-white shadow-card sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-start gap-3 sm:items-center">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-leaf sm:mt-0">
            <WhatsAppIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">
              Prefer to Book Directly on WhatsApp?
            </p>
            <p className="text-xs text-white/80">
              Complete the form below for a tracked booking reference, or send
              your{" "}
              {selectedService
                ? `${getBookingServiceTitle(selectedService)} `
                : ""}
              booking straight to our London team on WhatsApp.
            </p>
          </div>
        </div>
        <a
          href={buildWhatsAppBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-accent shrink-0 px-4 py-2.5 text-xs"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Book via WhatsApp
        </a>
      </div>

      {/* Progress Indicator */}
      <nav aria-label="Booking steps" className="rounded-xl border border-ivory-border bg-white p-5 shadow-card sm:p-6">
        <ol className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STEPS.map((s) => {
            const isCurrent = step === s.number;
            const isCompleted = step > s.number;
            return (
              <li key={s.number} className="flex items-center gap-3">
                <span
                  aria-current={isCurrent ? "step" : undefined}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                    isCompleted
                      ? "bg-emerald-dark text-white"
                      : isCurrent
                      ? "bg-forest text-white ring-4 ring-leaf/25"
                      : "border border-ivory-border bg-ivory text-charcoal-muted"
                  }`}
                >
                  {isCompleted ? <CheckIcon className="h-4 w-4" /> : `0${s.number}`}
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-editorial text-charcoal-muted">
                    Step {s.number}
                  </p>
                  <p
                    className={`truncate text-sm font-medium ${
                      isCurrent || isCompleted ? "text-forest" : "text-charcoal-muted"
                    }`}
                  >
                    {s.label}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Main Form Card */}
      <form
        id="booking-enquiry-form"
        onSubmit={handleSubmit}
        noValidate
        className="rounded-xl border border-ivory-border bg-white p-6 shadow-card sm:p-10"
      >
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="booking-company-website">Website</label>
          <input
            id="booking-company-website"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={companyWebsite}
            onChange={(e) => setCompanyWebsite(e.target.value)}
          />
        </div>

        {/* ================================================================
            STEP 1: SELECT A SERVICE
           ================================================================ */}
        {step === 1 && (
          <div>
            <p className="eyebrow">Step 01 of 04</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-forest sm:text-3xl">
              Select Your Primary Service
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Choose the discipline that best matches your project. Only one
              primary service is selected per booking enquiry — you can note any
              additional requirements in the brief.
            </p>

            {errors.service && (
              <p
                role="alert"
                className="mt-4 rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
              >
                {errors.service}
              </p>
            )}

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {BOOKING_SERVICES.map((svc) => {
                const isSelected = selectedService === svc.slug;
                return (
                  <div
                    key={svc.slug}
                    onClick={() => {
                      setSelectedService(svc.slug);
                      clearError("service");
                    }}
                    className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                      isSelected
                        ? "border-forest bg-ivory/60 shadow-editorial ring-2 ring-emerald-brand/25"
                        : "border-ivory-border bg-white hover:border-emerald-brand/60"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest">
                      <Image
                        src={svc.imageSrc}
                        alt={svc.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      {isSelected && (
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-forest px-3 py-1 text-xs font-semibold text-white shadow">
                          <CheckIcon className="h-3.5 w-3.5 text-leaf" />
                          Selected
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-serif text-2xl font-semibold text-forest">
                        {svc.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-muted">
                        {svc.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-ivory-border pt-4 text-xs text-charcoal-muted">
                        {svc.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-emerald-brand"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedService(svc.slug);
                          clearError("service");
                        }}
                        className={`mt-6 w-full rounded-sm px-4 py-3 text-sm font-semibold transition-colors ${
                          isSelected
                            ? "bg-forest text-white"
                            : "border border-forest/30 bg-white text-forest hover:border-forest hover:bg-forest hover:text-white"
                        }`}
                      >
                        {isSelected ? "Service Selected" : "Select Service"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================================
            STEP 2: CUSTOMER INFORMATION
           ================================================================ */}
        {step === 2 && (
          <div>
            <p className="eyebrow">Step 02 of 04</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-forest sm:text-3xl">
              Your Contact Information
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Tell us how our London studio team should reach you regarding your{" "}
              <strong className="text-forest">
                {selectedService ? getBookingServiceTitle(selectedService) : ""}
              </strong>{" "}
              enquiry.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="bk-fullName"
                  className="block text-sm font-medium text-forest"
                >
                  Full Name <span className="text-emerald-dark">*</span>
                </label>
                <input
                  id="bk-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? "bk-fullName-err" : undefined}
                  value={customer.fullName}
                  onChange={(e) => {
                    setCustomer({ ...customer, fullName: e.target.value });
                    clearError("fullName");
                  }}
                  placeholder="Your full name"
                  className={INPUT_CLASS}
                />
                {errors.fullName && (
                  <p id="bk-fullName-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="bk-email"
                  className="block text-sm font-medium text-forest"
                >
                  Email Address <span className="text-emerald-dark">*</span>
                </label>
                <input
                  id="bk-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "bk-email-err" : undefined}
                  value={customer.email}
                  onChange={(e) => {
                    setCustomer({ ...customer, email: e.target.value });
                    clearError("email");
                  }}
                  placeholder="you@example.com"
                  className={INPUT_CLASS}
                />
                {errors.email && (
                  <p id="bk-email-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="bk-phone"
                  className="block text-sm font-medium text-forest"
                >
                  Phone Number <span className="text-emerald-dark">*</span>
                </label>
                <input
                  id="bk-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "bk-phone-err" : undefined}
                  value={customer.phone}
                  onChange={(e) => {
                    setCustomer({ ...customer, phone: e.target.value });
                    clearError("phone");
                  }}
                  placeholder="+44 7XXX XXXXXX"
                  className={INPUT_CLASS}
                />
                {errors.phone && (
                  <p id="bk-phone-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="bk-company"
                  className="block text-sm font-medium text-forest"
                >
                  Company / Organisation{" "}
                  <span className="text-xs font-normal text-charcoal-muted">
                    (optional)
                  </span>
                </label>
                <input
                  id="bk-company"
                  name="companyOrganisation"
                  type="text"
                  autoComplete="organization"
                  value={customer.companyOrganisation}
                  onChange={(e) =>
                    setCustomer({ ...customer, companyOrganisation: e.target.value })
                  }
                  placeholder="Organisation or brand name"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="sm:col-span-2">
                <fieldset>
                  <legend className="block text-sm font-medium text-forest">
                    Preferred Contact Method{" "}
                    <span className="text-emerald-dark">*</span>
                  </legend>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {PREFERRED_CONTACT_METHODS.map((method) => {
                      const active = customer.preferredContactMethod === method;
                      return (
                        <label
                          key={method}
                          className={`flex cursor-pointer items-center justify-center gap-2 rounded-sm border px-4 py-3 text-sm font-medium transition-colors ${
                            active
                              ? "border-forest bg-forest text-white"
                              : "border-ivory-border bg-ivory/40 text-charcoal hover:border-emerald-brand"
                          }`}
                        >
                          <input
                            type="radio"
                            name="preferredContactMethod"
                            value={method}
                            checked={active}
                            onChange={() => {
                              setCustomer({
                                ...customer,
                                preferredContactMethod: method as PreferredContactMethod,
                              });
                              clearError("preferredContactMethod");
                            }}
                            className="sr-only"
                          />
                          {method}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                {errors.preferredContactMethod && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.preferredContactMethod}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="bk-country"
                  className="block text-sm font-medium text-forest"
                >
                  Country <span className="text-emerald-dark">*</span>
                </label>
                <input
                  id="bk-country"
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  required
                  aria-invalid={Boolean(errors.country)}
                  aria-describedby={errors.country ? "bk-country-err" : undefined}
                  value={customer.country}
                  onChange={(e) => {
                    setCustomer({ ...customer, country: e.target.value });
                    clearError("country");
                  }}
                  placeholder="United Kingdom"
                  className={INPUT_CLASS}
                />
                {errors.country && (
                  <p id="bk-country-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.country}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="bk-city"
                  className="block text-sm font-medium text-forest"
                >
                  City <span className="text-emerald-dark">*</span>
                </label>
                <input
                  id="bk-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  required
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? "bk-city-err" : undefined}
                  value={customer.city}
                  onChange={(e) => {
                    setCustomer({ ...customer, city: e.target.value });
                    clearError("city");
                  }}
                  placeholder="London"
                  className={INPUT_CLASS}
                />
                {errors.city && (
                  <p id="bk-city-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.city}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            STEP 3: SERVICE-SPECIFIC REQUIREMENTS
           ================================================================ */}
        {step === 3 && selectedService === "photography" && (
          <div>
            <p className="eyebrow">Step 03 of 04 · Photography</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-forest sm:text-3xl">
              Photography Project Requirements
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Share the details of your shoot so we can check studio and team
              availability and prepare an accurate proposal.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="ph-type" className="block text-sm font-medium text-forest">
                  Photography Type <span className="text-emerald-dark">*</span>
                </label>
                <select
                  id="ph-type"
                  required
                  aria-invalid={Boolean(errors.photographyType)}
                  value={photoReq.photographyType}
                  onChange={(e) => {
                    setPhotoReq({ ...photoReq, photographyType: e.target.value });
                    clearError("photographyType");
                  }}
                  className={INPUT_CLASS}
                >
                  <option value="">Select photography type</option>
                  {PHOTOGRAPHY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.photographyType && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.photographyType}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="ph-budget" className="block text-sm font-medium text-forest">
                  Estimated Budget <span className="text-emerald-dark">*</span>
                </label>
                <select
                  id="ph-budget"
                  required
                  aria-invalid={Boolean(errors.estimatedBudget)}
                  value={photoReq.estimatedBudget}
                  onChange={(e) => {
                    setPhotoReq({ ...photoReq, estimatedBudget: e.target.value });
                    clearError("estimatedBudget");
                  }}
                  className={INPUT_CLASS}
                >
                  <option value="">Select estimated budget</option>
                  {ESTIMATED_BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.estimatedBudget && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.estimatedBudget}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="ph-date" className="block text-sm font-medium text-forest">
                  Preferred Date <span className="text-emerald-dark">*</span>
                </label>
                <input
                  id="ph-date"
                  type="date"
                  required
                  aria-invalid={Boolean(errors.preferredDate)}
                  value={photoReq.preferredDate}
                  onChange={(e) => {
                    setPhotoReq({ ...photoReq, preferredDate: e.target.value });
                    clearError("preferredDate");
                  }}
                  className={INPUT_CLASS}
                />
                {errors.preferredDate && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.preferredDate}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="ph-altDate" className="block text-sm font-medium text-forest">
                  Alternative Date{" "}
                  <span className="text-xs font-normal text-charcoal-muted">(optional)</span>
                </label>
                <input
                  id="ph-altDate"
                  type="date"
                  value={photoReq.alternativeDate}
                  onChange={(e) => {
                    setPhotoReq({ ...photoReq, alternativeDate: e.target.value });
                    clearError("alternativeDate");
                  }}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="ph-time" className="block text-sm font-medium text-forest">
                  Preferred Start Time <span className="text-emerald-dark">*</span>
                </label>
                <input
                  id="ph-time"
                  type="time"
                  required
                  aria-invalid={Boolean(errors.preferredStartTime)}
                  value={photoReq.preferredStartTime}
                  onChange={(e) => {
                    setPhotoReq({ ...photoReq, preferredStartTime: e.target.value });
                    clearError("preferredStartTime");
                  }}
                  className={INPUT_CLASS}
                />
                {errors.preferredStartTime && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.preferredStartTime}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="ph-duration" className="block text-sm font-medium text-forest">
                  Estimated Duration <span className="text-emerald-dark">*</span>
                </label>
                <select
                  id="ph-duration"
                  required
                  aria-invalid={Boolean(errors.estimatedDuration)}
                  value={photoReq.estimatedDuration}
                  onChange={(e) => {
                    setPhotoReq({ ...photoReq, estimatedDuration: e.target.value });
                    clearError("estimatedDuration");
                  }}
                  className={INPUT_CLASS}
                >
                  <option value="">Select duration</option>
                  {PHOTOGRAPHY_DURATION_OPTIONS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                {errors.estimatedDuration && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.estimatedDuration}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="ph-location" className="block text-sm font-medium text-forest">
                  Event / Shoot Location <span className="text-emerald-dark">*</span>
                </label>
                <input
                  id="ph-location"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.location)}
                  value={photoReq.location}
                  onChange={(e) => {
                    setPhotoReq({ ...photoReq, location: e.target.value });
                    clearError("location");
                  }}
                  placeholder="Venue name, studio, or London postcode"
                  className={INPUT_CLASS}
                />
                {errors.location && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.location}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="ph-people" className="block text-sm font-medium text-forest">
                  Number of People{" "}
                  <span className="text-xs font-normal text-charcoal-muted">
                    (where applicable)
                  </span>
                </label>
                <input
                  id="ph-people"
                  type="text"
                  value={photoReq.numberOfPeople}
                  onChange={(e) =>
                    setPhotoReq({ ...photoReq, numberOfPeople: e.target.value })
                  }
                  placeholder="e.g. 1 individual, 6 team members, 120 guests"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ph-req" className="block text-sm font-medium text-forest">
                  Photography Requirements <span className="text-emerald-dark">*</span>
                </label>
                <textarea
                  id="ph-req"
                  rows={4}
                  required
                  aria-invalid={Boolean(errors.requirements)}
                  value={photoReq.requirements}
                  onChange={(e) => {
                    setPhotoReq({ ...photoReq, requirements: e.target.value });
                    clearError("requirements");
                  }}
                  placeholder="Describe the style, key shots, deliverables, outfit changes, or usage rights you require..."
                  className={`${INPUT_CLASS} resize-y`}
                />
                {errors.requirements && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.requirements}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ph-notes" className="block text-sm font-medium text-forest">
                  Additional Notes{" "}
                  <span className="text-xs font-normal text-charcoal-muted">(optional)</span>
                </label>
                <textarea
                  id="ph-notes"
                  rows={3}
                  value={photoReq.additionalNotes}
                  onChange={(e) =>
                    setPhotoReq({ ...photoReq, additionalNotes: e.target.value })
                  }
                  placeholder="Moodboard links, access notes, or deadline preferences..."
                  className={`${INPUT_CLASS} resize-y`}
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && selectedService === "videography" && (
          <div>
            <p className="eyebrow">Step 03 of 04 · Videography</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-forest sm:text-3xl">
              Videography Production Requirements
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Outline your filming schedule, deliverables, and visual direction
              for our production team.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="vd-type" className="block text-sm font-medium text-forest">
                  Video Type <span className="text-emerald-dark">*</span>
                </label>
                <select
                  id="vd-type"
                  required
                  aria-invalid={Boolean(errors.videoType)}
                  value={videoReq.videoType}
                  onChange={(e) => {
                    setVideoReq({ ...videoReq, videoType: e.target.value });
                    clearError("videoType");
                  }}
                  className={INPUT_CLASS}
                >
                  <option value="">Select video type</option>
                  {VIDEO_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.videoType && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.videoType}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="vd-budget" className="block text-sm font-medium text-forest">
                  Estimated Budget <span className="text-emerald-dark">*</span>
                </label>
                <select
                  id="vd-budget"
                  required
                  aria-invalid={Boolean(errors.estimatedBudget)}
                  value={videoReq.estimatedBudget}
                  onChange={(e) => {
                    setVideoReq({ ...videoReq, estimatedBudget: e.target.value });
                    clearError("estimatedBudget");
                  }}
                  className={INPUT_CLASS}
                >
                  <option value="">Select estimated budget</option>
                  {ESTIMATED_BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.estimatedBudget && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.estimatedBudget}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="vd-date" className="block text-sm font-medium text-forest">
                  Preferred Date <span className="text-emerald-dark">*</span>
                </label>
                <input
                  id="vd-date"
                  type="date"
                  required
                  aria-invalid={Boolean(errors.preferredDate)}
                  value={videoReq.preferredDate}
                  onChange={(e) => {
                    setVideoReq({ ...videoReq, preferredDate: e.target.value });
                    clearError("preferredDate");
                  }}
                  className={INPUT_CLASS}
                />
                {errors.preferredDate && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.preferredDate}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="vd-altDate" className="block text-sm font-medium text-forest">
                  Alternative Date{" "}
                  <span className="text-xs font-normal text-charcoal-muted">(optional)</span>
                </label>
                <input
                  id="vd-altDate"
                  type="date"
                  value={videoReq.alternativeDate}
                  onChange={(e) =>
                    setVideoReq({ ...videoReq, alternativeDate: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="vd-location" className="block text-sm font-medium text-forest">
                  Event / Production Location <span className="text-emerald-dark">*</span>
                </label>
                <input
                  id="vd-location"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.location)}
                  value={videoReq.location}
                  onChange={(e) => {
                    setVideoReq({ ...videoReq, location: e.target.value });
                    clearError("location");
                  }}
                  placeholder="Venue, studio, or filming location(s)"
                  className={INPUT_CLASS}
                />
                {errors.location && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.location}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="vd-duration" className="block text-sm font-medium text-forest">
                  Expected Video Duration <span className="text-emerald-dark">*</span>
                </label>
                <select
                  id="vd-duration"
                  required
                  aria-invalid={Boolean(errors.expectedVideoDuration)}
                  value={videoReq.expectedVideoDuration}
                  onChange={(e) => {
                    setVideoReq({
                      ...videoReq,
                      expectedVideoDuration: e.target.value,
                    });
                    clearError("expectedVideoDuration");
                  }}
                  className={INPUT_CLASS}
                >
                  <option value="">Select expected final video length</option>
                  {VIDEO_DURATION_OPTIONS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                {errors.expectedVideoDuration && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.expectedVideoDuration}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="vd-req" className="block text-sm font-medium text-forest">
                  Production Requirements <span className="text-emerald-dark">*</span>
                </label>
                <textarea
                  id="vd-req"
                  rows={4}
                  required
                  aria-invalid={Boolean(errors.requirements)}
                  value={videoReq.requirements}
                  onChange={(e) => {
                    setVideoReq({ ...videoReq, requirements: e.target.value });
                    clearError("requirements");
                  }}
                  placeholder="Tell us about your filming objectives, audio/interview needs, aspect ratios (16:9 / 9:16), or delivery platforms..."
                  className={`${INPUT_CLASS} resize-y`}
                />
                {errors.requirements && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.requirements}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="vd-notes" className="block text-sm font-medium text-forest">
                  Additional Notes{" "}
                  <span className="text-xs font-normal text-charcoal-muted">(optional)</span>
                </label>
                <textarea
                  id="vd-notes"
                  rows={3}
                  value={videoReq.additionalNotes}
                  onChange={(e) =>
                    setVideoReq({ ...videoReq, additionalNotes: e.target.value })
                  }
                  placeholder="Reference videos, script status, or turnaround expectations..."
                  className={`${INPUT_CLASS} resize-y`}
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && selectedService === "graphic-design" && (
          <div>
            <p className="eyebrow">Step 03 of 04 · Graphic Design</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-forest sm:text-3xl">
              Graphic Design Project Brief
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Share your brand goals, required deliverables, and target delivery
              timeline.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="gd-type" className="block text-sm font-medium text-forest">
                  Design Type <span className="text-emerald-dark">*</span>
                </label>
                <select
                  id="gd-type"
                  required
                  aria-invalid={Boolean(errors.designType)}
                  value={designReq.designType}
                  onChange={(e) => {
                    setDesignReq({ ...designReq, designType: e.target.value });
                    clearError("designType");
                  }}
                  className={INPUT_CLASS}
                >
                  <option value="">Select design type</option>
                  {DESIGN_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.designType && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.designType}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="gd-budget" className="block text-sm font-medium text-forest">
                  Estimated Budget <span className="text-emerald-dark">*</span>
                </label>
                <select
                  id="gd-budget"
                  required
                  aria-invalid={Boolean(errors.estimatedBudget)}
                  value={designReq.estimatedBudget}
                  onChange={(e) => {
                    setDesignReq({ ...designReq, estimatedBudget: e.target.value });
                    clearError("estimatedBudget");
                  }}
                  className={INPUT_CLASS}
                >
                  <option value="">Select estimated budget</option>
                  {ESTIMATED_BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.estimatedBudget && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.estimatedBudget}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="gd-date" className="block text-sm font-medium text-forest">
                  Preferred Delivery Date <span className="text-emerald-dark">*</span>
                </label>
                <input
                  id="gd-date"
                  type="date"
                  required
                  aria-invalid={Boolean(errors.preferredDeliveryDate)}
                  value={designReq.preferredDeliveryDate}
                  onChange={(e) => {
                    setDesignReq({
                      ...designReq,
                      preferredDeliveryDate: e.target.value,
                    });
                    clearError("preferredDeliveryDate");
                  }}
                  className={INPUT_CLASS}
                />
                {errors.preferredDeliveryDate && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.preferredDeliveryDate}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="gd-items" className="block text-sm font-medium text-forest">
                  Number of Design Items <span className="text-emerald-dark">*</span>
                </label>
                <input
                  id="gd-items"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.numberOfDesignItems)}
                  value={designReq.numberOfDesignItems}
                  onChange={(e) => {
                    setDesignReq({
                      ...designReq,
                      numberOfDesignItems: e.target.value,
                    });
                    clearError("numberOfDesignItems");
                  }}
                  placeholder="e.g. 1 logo suite, 3 flyers, 12 social templates"
                  className={INPUT_CLASS}
                />
                {errors.numberOfDesignItems && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.numberOfDesignItems}
                  </p>
                )}
              </div>

              <div>
                <fieldset>
                  <legend className="block text-sm font-medium text-forest">
                    Do you have an existing brand identity?{" "}
                    <span className="text-emerald-dark">*</span>
                  </legend>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {(["Yes", "No"] as const).map((option) => {
                      const active = designReq.hasExistingBrandIdentity === option;
                      return (
                        <label
                          key={option}
                          className={`flex cursor-pointer items-center justify-center rounded-sm border px-4 py-2.5 text-sm font-medium transition-colors ${
                            active
                              ? "border-forest bg-forest text-white"
                              : "border-ivory-border bg-ivory/40 text-charcoal hover:border-emerald-brand"
                          }`}
                        >
                          <input
                            type="radio"
                            name="hasExistingBrandIdentity"
                            value={option}
                            checked={active}
                            onChange={() => {
                              setDesignReq({
                                ...designReq,
                                hasExistingBrandIdentity: option,
                              });
                              clearError("hasExistingBrandIdentity");
                            }}
                            className="sr-only"
                          />
                          {option}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                {errors.hasExistingBrandIdentity && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.hasExistingBrandIdentity}
                  </p>
                )}
              </div>

              <div>
                <fieldset>
                  <legend className="block text-sm font-medium text-forest">
                    Do you have reference images?{" "}
                    <span className="text-emerald-dark">*</span>
                  </legend>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {(["Yes", "No"] as const).map((option) => {
                      const active = designReq.hasReferenceImages === option;
                      return (
                        <label
                          key={option}
                          className={`flex cursor-pointer items-center justify-center rounded-sm border px-4 py-2.5 text-sm font-medium transition-colors ${
                            active
                              ? "border-forest bg-forest text-white"
                              : "border-ivory-border bg-ivory/40 text-charcoal hover:border-emerald-brand"
                          }`}
                        >
                          <input
                            type="radio"
                            name="hasReferenceImages"
                            value={option}
                            checked={active}
                            onChange={() => {
                              setDesignReq({
                                ...designReq,
                                hasReferenceImages: option,
                              });
                              clearError("hasReferenceImages");
                            }}
                            className="sr-only"
                          />
                          {option}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                {errors.hasReferenceImages && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.hasReferenceImages}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="gd-desc" className="block text-sm font-medium text-forest">
                  Project Description <span className="text-emerald-dark">*</span>
                </label>
                <textarea
                  id="gd-desc"
                  rows={4}
                  required
                  aria-invalid={Boolean(errors.projectDescription)}
                  value={designReq.projectDescription}
                  onChange={(e) => {
                    setDesignReq({
                      ...designReq,
                      projectDescription: e.target.value,
                    });
                    clearError("projectDescription");
                  }}
                  placeholder="Describe your brand, target audience, print/digital format sizes, and design direction..."
                  className={`${INPUT_CLASS} resize-y`}
                />
                {errors.projectDescription && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.projectDescription}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="gd-notes" className="block text-sm font-medium text-forest">
                  Additional Notes{" "}
                  <span className="text-xs font-normal text-charcoal-muted">(optional)</span>
                </label>
                <textarea
                  id="gd-notes"
                  rows={3}
                  value={designReq.additionalNotes}
                  onChange={(e) =>
                    setDesignReq({ ...designReq, additionalNotes: e.target.value })
                  }
                  placeholder="Links to existing brand guidelines, print specifications, or inspiration..."
                  className={`${INPUT_CLASS} resize-y`}
                />
              </div>
            </div>
          </div>
        )}

        {/* Optional Reference File Upload (shown on Step 3 for all services) */}
        {step === 3 && (
          <div className="mt-8 border-t border-ivory-border pt-6">
            <label
              htmlFor="bk-reference-file"
              className="block text-sm font-medium text-forest"
            >
              Reference File or Project Brief{" "}
              <span className="text-xs font-normal text-charcoal-muted">
                (optional · PDF, JPG, PNG, WEBP, DOC, DOCX · Max 5 MB)
              </span>
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                id="bk-reference-file"
                name="referenceFile"
                type="file"
                accept={ALLOWED_ATTACHMENT_EXTENSIONS.join(",")}
                onChange={handleFileChange}
                className="block w-full text-sm text-charcoal-muted file:mr-4 file:rounded-sm file:border-0 file:bg-forest file:px-4 file:py-2.5 file:text-xs file:font-semibold file:text-white hover:file:bg-emerald-dark"
              />
              {referenceFile && (
                <button
                  type="button"
                  onClick={() => setReferenceFile(null)}
                  className="shrink-0 text-xs font-semibold text-red-700 underline underline-offset-4 hover:text-red-900"
                >
                  Remove File
                </button>
              )}
            </div>
            {referenceFile && (
              <p className="mt-2 text-xs text-emerald-dark">
                Attached: <strong>{referenceFile.name}</strong> (
                {(referenceFile.size / 1024).toFixed(0)} KB)
              </p>
            )}
            {errors.referenceFile && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                {errors.referenceFile}
              </p>
            )}
          </div>
        )}

        {/* ================================================================
            STEP 4: REVIEW AND SUBMIT
           ================================================================ */}
        {step === 4 && selectedService && (
          <div>
            <p className="eyebrow">Step 04 of 04</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-forest sm:text-3xl">
              Review Your Booking Enquiry
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Please check your details below before submitting. You can go back
              to any step to make corrections.
            </p>

            <div className="mt-8 space-y-6">
              {/* Summary: Service */}
              <div className="rounded-lg border border-ivory-border bg-ivory/40 p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-serif text-lg font-semibold text-forest">
                    Selected Service
                  </h3>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-semibold text-emerald-dark underline underline-offset-4 hover:text-forest"
                  >
                    Change
                  </button>
                </div>
                <p className="mt-2 text-sm font-medium text-charcoal">
                  {getBookingServiceTitle(selectedService)}
                </p>
              </div>

              {/* Summary: Customer Details */}
              <div className="rounded-lg border border-ivory-border bg-ivory/40 p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-serif text-lg font-semibold text-forest">
                    Customer Information
                  </h3>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs font-semibold text-emerald-dark underline underline-offset-4 hover:text-forest"
                  >
                    Edit
                  </button>
                </div>
                <dl className="mt-3 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-charcoal-muted">Full Name</dt>
                    <dd className="font-medium text-charcoal">{customer.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-charcoal-muted">Email Address</dt>
                    <dd className="font-medium text-charcoal">{customer.email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-charcoal-muted">Phone Number</dt>
                    <dd className="font-medium text-charcoal">{customer.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-charcoal-muted">Preferred Contact</dt>
                    <dd className="font-medium text-charcoal">
                      {customer.preferredContactMethod}
                    </dd>
                  </div>
                  {customer.companyOrganisation && (
                    <div>
                      <dt className="text-xs text-charcoal-muted">
                        Company / Organisation
                      </dt>
                      <dd className="font-medium text-charcoal">
                        {customer.companyOrganisation}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-xs text-charcoal-muted">Location</dt>
                    <dd className="font-medium text-charcoal">
                      {customer.city}, {customer.country}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Summary: Service Requirements */}
              <div className="rounded-lg border border-ivory-border bg-ivory/40 p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-serif text-lg font-semibold text-forest">
                    Project Requirements
                  </h3>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs font-semibold text-emerald-dark underline underline-offset-4 hover:text-forest"
                  >
                    Edit
                  </button>
                </div>
                <dl className="mt-3 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                  {Object.entries(getActiveRequirements())
                    .filter(([, val]) => Boolean(val && val.trim()))
                    .map(([key, val]) => {
                      const isLong =
                        key === "requirements" ||
                        key === "projectDescription" ||
                        key === "additionalNotes";
                      const label = key
                        .replace(/([A-Z])/g, " $1")
                        .replace(/^./, (c) => c.toUpperCase());
                      return (
                        <div key={key} className={isLong ? "sm:col-span-2" : ""}>
                          <dt className="text-xs text-charcoal-muted">{label}</dt>
                          <dd className="mt-0.5 whitespace-pre-line font-medium text-charcoal">
                            {val}
                          </dd>
                        </div>
                      );
                    })}
                  {referenceFile && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-charcoal-muted">Reference File</dt>
                      <dd className="mt-0.5 font-medium text-emerald-dark">
                        {referenceFile.name} ({(referenceFile.size / 1024).toFixed(0)} KB)
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Enquiry Process Notice */}
              <div className="rounded-lg border border-emerald-brand/30 bg-ivory p-4 text-xs leading-relaxed text-charcoal-muted">
                <strong className="text-forest">Enquiry Notice:</strong> Submitting
                this form sends a project enquiry to Young Koncept and does not
                confirm an appointment or guarantee date availability. Our team
                will review your brief, arrange a consultation if required, and
                provide a tailored quotation before confirmation.
              </div>

              {/* Confirmations */}
              <div className="space-y-3 pt-2">
                <label className="flex items-start gap-3 text-sm text-charcoal">
                  <input
                    type="checkbox"
                    checked={confirmAccuracy}
                    onChange={(e) => {
                      setConfirmAccuracy(e.target.checked);
                      clearError("confirmAccuracy");
                    }}
                    className="mt-1 h-4 w-4 rounded-sm border-ivory-border accent-forest"
                  />
                  <span>
                    I confirm that the information provided in this booking
                    enquiry is accurate to the best of my knowledge.{" "}
                    <span className="text-emerald-dark">*</span>
                  </span>
                </label>
                {errors.confirmAccuracy && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {errors.confirmAccuracy}
                  </p>
                )}

                <label className="flex items-start gap-3 text-sm text-charcoal">
                  <input
                    type="checkbox"
                    checked={acceptPrivacy}
                    onChange={(e) => {
                      setAcceptPrivacy(e.target.checked);
                      clearError("acceptPrivacy");
                    }}
                    className="mt-1 h-4 w-4 rounded-sm border-ivory-border accent-forest"
                  />
                  <span>
                    I have read and accept the Young Koncept{" "}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      className="font-medium text-forest underline decoration-emerald-brand underline-offset-4 hover:text-emerald-dark"
                    >
                      Privacy Policy
                    </Link>{" "}
                    and consent to my details being used to respond to this
                    enquiry. <span className="text-emerald-dark">*</span>
                  </span>
                </label>
                {errors.acceptPrivacy && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {errors.acceptPrivacy}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Server / Submission Error */}
        {submitError && (
          <div
            role="alert"
            className="mt-6 rounded-sm border border-red-300 bg-red-50 p-4 text-sm text-red-800"
          >
            {submitError}
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-10 flex flex-col-reverse items-stretch justify-between gap-4 border-t border-ivory-border pt-6 sm:flex-row sm:items-center">
          <div>
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                disabled={submitting}
                className="btn-outline w-full sm:w-auto"
              >
                Back
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="btn-primary w-full py-4 text-base font-semibold shadow-editorial sm:w-auto sm:py-3.5 sm:text-sm"
              >
                {nextStepLabel}
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            ) : (
              <>
                <a
                  href={buildWhatsAppBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full py-3.5 text-sm font-semibold sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4 text-emerald-dark" />
                  Book via WhatsApp
                </a>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full py-4 text-base font-semibold shadow-editorial disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:py-3.5 sm:text-sm"
                >
                  {submitting
                    ? "Submitting Booking Enquiry..."
                    : "Submit Booking Enquiry"}
                  {!submitting && <ArrowRightIcon className="h-4 w-4" />}
                </button>
              </>
            )}
          </div>
        </div>
      </form>

      {/* Sticky Mobile Action Bar — keeps Continue / Submit always visible on small screens */}
      <div
        role="region"
        aria-label="Booking step actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/15 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(7,92,59,0.14)] backdrop-blur-md sm:hidden"
      >
        <div className="mx-auto flex max-w-lg items-center gap-3">
          {step > 1 && (
            <button
              type="button"
              onClick={handleBack}
              disabled={submitting}
              className="btn-outline shrink-0 px-4 py-3.5 text-sm font-semibold"
            >
              Back
            </button>
          )}
          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-sm px-5 py-3.5 text-sm font-semibold tracking-wide transition-colors ${
                step === 1 && !selectedService
                  ? "bg-forest/75 text-white"
                  : "bg-forest text-white shadow-md hover:bg-emerald-dark"
              }`}
            >
              <span>{nextStepLabel}</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0 text-leaf" />
            </button>
          ) : (
            <button
              type="submit"
              form="booking-enquiry-form"
              disabled={submitting}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-forest px-5 py-3.5 text-sm font-semibold tracking-wide text-white shadow-md transition-colors hover:bg-emerald-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>
                {submitting ? "Submitting Enquiry..." : "Submit Booking Enquiry"}
              </span>
              {!submitting && (
                <ArrowRightIcon className="h-4 w-4 shrink-0 text-leaf" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Studio Contact Strip */}
      <div className="rounded-xl border border-ivory-border bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="eyebrow">Need Assistance?</p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-forest">
              Speak Directly With Our London Studio
            </h3>
            <p className="mt-1 text-sm text-charcoal-muted">
              Have a multi-service brief or an urgent shoot date? Reach our team
              directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm text-charcoal">
            <a
              href={SITE_CONFIG.phones[0].href}
              className="inline-flex items-center gap-2 font-medium text-forest hover:text-emerald-dark"
            >
              <PhoneIcon className="h-4 w-4 text-emerald-dark" />
              {SITE_CONFIG.phones[0].display}
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 font-medium text-forest hover:text-emerald-dark"
            >
              <MailIcon className="h-4 w-4 text-emerald-dark" />
              {SITE_CONFIG.email}
            </a>
            <a
              href={buildWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline px-4 py-2.5 text-xs"
            >
              <WhatsAppIcon className="h-4 w-4 text-emerald-dark" />
              Book via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
