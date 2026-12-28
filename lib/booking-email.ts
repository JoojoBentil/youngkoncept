import { SITE_CONFIG } from "./site";
import type { BookingRecord } from "./booking-types";

export interface BookingEmailResult {
  configured: boolean;
  provider?: "resend" | "webhook";
  customerEmailSent: boolean;
  adminEmailSent: boolean;
  error?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatRequirementLabel(key: string): string {
  const labels: Record<string, string> = {
    photographyType: "Photography Type",
    videoType: "Video Type",
    designType: "Design Type",
    preferredDate: "Preferred Date",
    alternativeDate: "Alternative Date",
    preferredStartTime: "Preferred Start Time",
    preferredDeliveryDate: "Preferred Delivery Date",
    location: "Location",
    estimatedDuration: "Estimated Duration",
    expectedVideoDuration: "Expected Video Duration",
    numberOfPeople: "Number of People",
    numberOfDesignItems: "Number of Design Items",
    hasExistingBrandIdentity: "Existing Brand Identity",
    hasReferenceImages: "Reference Images Available",
    requirements: "Project Requirements",
    projectDescription: "Project Description",
    estimatedBudget: "Estimated Budget",
    additionalNotes: "Additional Notes",
  };
  return labels[key] || key;
}

function buildRequirementsSummaryLines(booking: BookingRecord): string[] {
  return Object.entries(booking.requirements)
    .filter(([, value]) => Boolean(value && value.trim()))
    .map(([key, value]) => `${formatRequirementLabel(key)}: ${value}`);
}

function buildCustomerEmailContent(booking: BookingRecord) {
  const submittedDate = new Date(booking.createdAt).toLocaleString("en-GB", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Europe/London",
  });
  const reqLines = buildRequirementsSummaryLines(booking);

  const text = [
    `Dear ${booking.fullName},`,
    "",
    "Thank you for choosing Young Koncept. Your enquiry has been successfully received. Our team will review your requirements and contact you shortly.",
    "",
    `Booking Reference: ${booking.bookingReference}`,
    `Selected Service: ${booking.serviceLabel}`,
    `Submission Date: ${submittedDate} (UK Time)`,
    "",
    "Brief Summary:",
    ...reqLines,
    "",
    "Important Notice:",
    "Submitting this enquiry does not guarantee availability or confirm a booking. All enquiries are reviewed manually by our team before consultation, quotation, and confirmation.",
    "",
    "If you need to reach us sooner:",
    `Telephone: ${SITE_CONFIG.phones.map((p) => p.display).join(" / ")}`,
    `Email: ${SITE_CONFIG.email}`,
    `WhatsApp: ${SITE_CONFIG.whatsappUrl}`,
    "",
    "Warm regards,",
    "YOUNG KONCEPT — London",
    SITE_CONFIG.tagline,
  ].join("\n");

  const htmlRows = reqLines
    .map((line) => {
      const idx = line.indexOf(":");
      const label = idx > -1 ? line.slice(0, idx) : "";
      const val = idx > -1 ? line.slice(idx + 1).trim() : line;
      return `<tr><td style="padding:6px 12px 6px 0;color:#47554E;font-size:13px;vertical-align:top;white-space:nowrap;"><strong>${escapeHtml(label)}</strong></td><td style="padding:6px 0;color:#171F1B;font-size:13px;">${escapeHtml(val).replace(/\n/g, "<br/>")}</td></tr>`;
    })
    .join("");

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;background:#F5F7F2;padding:32px 16px;color:#171F1B;">
      <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #D8E1D2;">
        <div style="background:#075C3B;padding:28px 32px;color:#FFFFFF;">
          <p style="margin:0;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#69B956;">YOUNG KONCEPT · LONDON</p>
          <h1 style="margin:10px 0 0;font-family:Georgia,serif;font-size:24px;font-weight:600;color:#FFFFFF;">Your Enquiry Has Been Received</h1>
        </div>
        <div style="padding:28px 32px;">
          <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">Dear ${escapeHtml(booking.fullName)},</p>
          <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#47554E;">
            Thank you for choosing Young Koncept. Your enquiry has been successfully received. Our team will review your requirements and contact you shortly.
          </p>
          <div style="background:#F5F7F2;border-left:3px solid #159B70;padding:16px 20px;margin-bottom:24px;">
            <p style="margin:0;font-size:12px;text-transform:uppercase;letter-spacing:0.12em;color:#0F7A57;">Booking Reference</p>
            <p style="margin:6px 0 0;font-size:20px;font-weight:700;color:#075C3B;letter-spacing:0.04em;">${escapeHtml(booking.bookingReference)}</p>
            <p style="margin:8px 0 0;font-size:13px;color:#47554E;">Service: <strong>${escapeHtml(booking.serviceLabel)}</strong> · Submitted: ${escapeHtml(submittedDate)}</p>
          </div>
          <h2 style="margin:0 0 12px;font-family:Georgia,serif;font-size:16px;color:#075C3B;">Enquiry Summary</h2>
          <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">${htmlRows}</table>
          <p style="margin:0 0 20px;font-size:12px;line-height:1.6;color:#47554E;background:#F5F7F2;padding:12px 14px;border:1px solid #D8E1D2;">
            Please note: Submitting this enquiry does not guarantee date availability or confirm a booking. Our team will review your brief, arrange a consultation where needed, and issue a tailored quotation.
          </p>
          <p style="margin:0;font-size:13px;color:#47554E;">
            Warm regards,<br/>
            <strong style="color:#075C3B;">YOUNG KONCEPT</strong><br/>
            <span style="font-size:11px;letter-spacing:0.16em;color:#159B70;">${SITE_CONFIG.tagline}</span>
          </p>
        </div>
      </div>
    </div>
  `;

  return {
    subject: "Your Young Koncept Enquiry Has Been Received",
    text,
    html,
  };
}

function buildAdminEmailContent(booking: BookingRecord, siteUrl: string) {
  const adminDashboardUrl = `${siteUrl.replace(/\/$/, "")}/admin/bookings`;
  const reqLines = buildRequirementsSummaryLines(booking);

  const text = [
    `New Booking Enquiry — ${booking.bookingReference}`,
    "",
    "Customer Contact Information:",
    `Full Name: ${booking.fullName}`,
    `Email: ${booking.email}`,
    `Phone: ${booking.phone}`,
    `Company / Organisation: ${booking.companyOrganisation || "Not specified"}`,
    `Preferred Contact Method: ${booking.preferredContactMethod}`,
    `Location: ${booking.city}, ${booking.country}`,
    "",
    "Project Details:",
    `Selected Service: ${booking.serviceLabel}`,
    `Preferred Date: ${booking.preferredDate || "Not specified"}`,
    `Shoot / Project Location: ${booking.location || "Not specified"}`,
    `Estimated Budget: ${booking.estimatedBudget || "Not specified"}`,
    `Reference File Attached: ${booking.attachmentName || "None"}`,
    "",
    "Service-Specific Requirements:",
    ...reqLines,
    "",
    `Manage this enquiry in the Admin Dashboard: ${adminDashboardUrl}`,
  ].join("\n");

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;background:#F5F7F2;padding:24px 16px;color:#171F1B;">
      <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #D8E1D2;">
        <div style="background:#075C3B;padding:24px 28px;color:#FFFFFF;">
          <p style="margin:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#69B956;">ADMIN NOTIFICATION</p>
          <h1 style="margin:8px 0 0;font-family:Georgia,serif;font-size:22px;color:#FFFFFF;">New Booking Enquiry – ${escapeHtml(booking.bookingReference)}</h1>
        </div>
        <div style="padding:24px 28px;font-size:14px;line-height:1.6;">
          <p style="margin:0 0 12px;"><strong>Service:</strong> ${escapeHtml(booking.serviceLabel)}</p>
          <p style="margin:0 0 12px;"><strong>Customer:</strong> ${escapeHtml(booking.fullName)} (${escapeHtml(booking.email)} · ${escapeHtml(booking.phone)})</p>
          <p style="margin:0 0 12px;"><strong>Preferred Contact:</strong> ${escapeHtml(booking.preferredContactMethod)} · <strong>City/Country:</strong> ${escapeHtml(booking.city)}, ${escapeHtml(booking.country)}</p>
          ${booking.companyOrganisation ? `<p style="margin:0 0 12px;"><strong>Organisation:</strong> ${escapeHtml(booking.companyOrganisation)}</p>` : ""}
          <p style="margin:0 0 12px;"><strong>Preferred Date:</strong> ${escapeHtml(booking.preferredDate || "Not specified")} · <strong>Location:</strong> ${escapeHtml(booking.location || "Not specified")}</p>
          <p style="margin:0 0 16px;"><strong>Reference File:</strong> ${escapeHtml(booking.attachmentName || "None")}</p>
          <div style="background:#F5F7F2;padding:14px 16px;border:1px solid #D8E1D2;margin-bottom:20px;">
            <p style="margin:0 0 8px;font-weight:600;color:#075C3B;">Requirements</p>
            <p style="margin:0;font-size:13px;white-space:pre-line;color:#171F1B;">${escapeHtml(reqLines.join("\n"))}</p>
          </div>
          <a href="${escapeHtml(adminDashboardUrl)}" style="display:inline-block;background:#0F7A57;color:#FFFFFF;text-decoration:none;padding:12px 20px;font-size:13px;font-weight:600;border-radius:2px;">Open Admin Bookings Dashboard</a>
        </div>
      </div>
    </div>
  `;

  return {
    subject: `New Booking Enquiry – ${booking.bookingReference}`,
    text,
    html,
  };
}

async function sendViaResend(params: {
  apiKey: string;
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}): Promise<boolean> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      reply_to: params.replyTo,
      subject: params.subject,
      text: params.text,
      html: params.html,
    }),
  });
  return response.ok;
}

export async function sendBookingNotifications(
  booking: BookingRecord
): Promise<BookingEmailResult> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE_CONFIG.domain;
  const adminEmail =
    process.env.BOOKING_ADMIN_EMAIL ||
    process.env.CONTACT_TO_EMAIL ||
    SITE_CONFIG.email;
  const fromEmail =
    process.env.BOOKING_FROM_EMAIL ||
    process.env.CONTACT_FROM_EMAIL ||
    "Young Koncept <onboarding@resend.dev>";

  const customerContent = buildCustomerEmailContent(booking);
  const adminContent = buildAdminEmailContent(booking, siteUrl);

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    let customerEmailSent = false;
    let adminEmailSent = false;

    try {
      customerEmailSent = await sendViaResend({
        apiKey: resendApiKey,
        from: fromEmail,
        to: booking.email,
        replyTo: adminEmail,
        subject: customerContent.subject,
        text: customerContent.text,
        html: customerContent.html,
      });
    } catch {
      customerEmailSent = false;
    }

    try {
      adminEmailSent = await sendViaResend({
        apiKey: resendApiKey,
        from: fromEmail,
        to: adminEmail,
        replyTo: booking.email,
        subject: adminContent.subject,
        text: adminContent.text,
        html: adminContent.html,
      });
    } catch {
      adminEmailSent = false;
    }

    return {
      configured: true,
      provider: "resend",
      customerEmailSent,
      adminEmailSent,
    };
  }

  // Optional webhook fallback if configured
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "booking_enquiry",
          bookingReference: booking.bookingReference,
          customerEmail: {
            to: booking.email,
            subject: customerContent.subject,
            text: customerContent.text,
          },
          adminEmail: {
            to: adminEmail,
            subject: adminContent.subject,
            text: adminContent.text,
          },
        }),
      });
      return {
        configured: true,
        provider: "webhook",
        customerEmailSent: response.ok,
        adminEmailSent: response.ok,
      };
    } catch {
      return {
        configured: true,
        provider: "webhook",
        customerEmailSent: false,
        adminEmailSent: false,
        error: "Webhook dispatch failed.",
      };
    }
  }

  // Do not pretend an email was sent when no provider is configured
  return {
    configured: false,
    customerEmailSent: false,
    adminEmailSent: false,
  };
}
