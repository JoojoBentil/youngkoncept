import { SITE_CONFIG } from "./site";

export interface ContactPayload {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  serviceRequired: string;
  message: string;
  companyWebsite?: string; // honeypot
  formLoadedAt?: number;
}

export interface QuotePayload {
  fullName: string;
  email: string;
  telephone: string;
  companyName?: string;
  serviceRequired: string;
  projectDescription: string;
  estimatedBudget?: string;
  preferredProjectDate: string;
  additionalInformation?: string;
  companyWebsite?: string; // honeypot
  formLoadedAt?: number;
}

export type FieldErrors = Record<string, string>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s\-()]{6,22}$/;

// Lightweight per-IP rate limiter for server-side route protection
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 6;

export function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(clientKey);
  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

export function isLikelySpam(honeypot?: string, formLoadedAt?: number): boolean {
  if (honeypot && honeypot.trim().length > 0) {
    return true;
  }
  if (typeof formLoadedAt === "number") {
    const elapsed = Date.now() - formLoadedAt;
    if (elapsed >= 0 && elapsed < 1200) {
      return true;
    }
  }
  return false;
}

export function validateContact(data: ContactPayload): FieldErrors {
  const errors: FieldErrors = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!data.email || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!data.phone || !PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = "Please enter a valid telephone number.";
  }
  if (!data.subject || data.subject.trim().length < 3) {
    errors.subject = "Please provide a brief subject for your enquiry.";
  }
  if (!data.serviceRequired || data.serviceRequired.trim().length < 2) {
    errors.serviceRequired = "Please select the service you require.";
  }
  if (!data.message || data.message.trim().length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }

  return errors;
}

export function validateQuote(data: QuotePayload): FieldErrors {
  const errors: FieldErrors = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!data.email || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!data.telephone || !PHONE_REGEX.test(data.telephone.trim())) {
    errors.telephone = "Please enter a valid telephone number.";
  }
  if (!data.serviceRequired || data.serviceRequired.trim().length < 2) {
    errors.serviceRequired = "Please select the service you require.";
  }
  if (!data.projectDescription || data.projectDescription.trim().length < 15) {
    errors.projectDescription =
      "Please describe your project requirements (at least 15 characters).";
  }
  if (!data.preferredProjectDate || data.preferredProjectDate.trim().length < 6) {
    errors.preferredProjectDate = "Please select a preferred project date.";
  }

  return errors;
}

export async function dispatchEnquiry(
  type: "contact" | "quote",
  subject: string,
  plainTextBody: string,
  payload: Record<string, unknown>
): Promise<{ delivered: boolean; provider?: string }> {
  const toEmail = process.env.CONTACT_TO_EMAIL || SITE_CONFIG.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Young Koncept Website <onboarding@resend.dev>";

  // Option 1: Resend API if configured
  if (process.env.RESEND_API_KEY) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject,
        text: plainTextBody,
      }),
    });

    if (!response.ok) {
      throw new Error("Email delivery provider rejected the request.");
    }
    return { delivered: true, provider: "resend" };
  }

  // Option 2: Custom server webhook if configured
  if (process.env.ENQUIRY_WEBHOOK_URL) {
    const response = await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type,
        subject,
        summary: plainTextBody,
        payload,
        receivedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error("Enquiry webhook rejected the request.");
    }
    return { delivered: true, provider: "webhook" };
  }

  // No outbound email/webhook configured yet — be transparent rather than faking delivery
  return { delivered: false };
}
