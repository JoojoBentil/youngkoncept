import { NextRequest, NextResponse } from "next/server";
import { createBooking, updateBookingEmailStatus } from "@/lib/booking-db";
import { sendBookingNotifications } from "@/lib/booking-email";
import type {
  BookingServiceSlug,
  BookingSubmissionPayload,
  PreferredContactMethod,
} from "@/lib/booking-types";
import {
  sanitizeFileName,
  sanitizeRequirements,
  sanitizeText,
  validateAttachment,
  validateFullBooking,
} from "@/lib/booking-validation";
import { checkRateLimit, isLikelySpam } from "@/lib/enquiries";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (!checkRateLimit(`booking:${clientIp}`)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many booking enquiries were submitted recently. Please wait a few minutes or contact our studio directly.",
        },
        { status: 429 }
      );
    }

    const contentType = request.headers.get("content-type") || "";
    let payload: BookingSubmissionPayload;
    let attachmentData: {
      fileName: string;
      mimeType: string;
      sizeBytes: number;
      base64Data: string;
    } | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const rawJson = formData.get("payload");
      if (typeof rawJson !== "string") {
        return NextResponse.json(
          { ok: false, error: "Invalid booking submission format." },
          { status: 400 }
        );
      }

      try {
        payload = JSON.parse(rawJson) as BookingSubmissionPayload;
      } catch {
        return NextResponse.json(
          { ok: false, error: "Unable to read booking payload." },
          { status: 400 }
        );
      }

      const fileEntry = formData.get("referenceFile");
      if (fileEntry && fileEntry instanceof File && fileEntry.size > 0) {
        const attachmentError = validateAttachment(
          fileEntry.name,
          fileEntry.type,
          fileEntry.size
        );
        if (attachmentError) {
          return NextResponse.json(
            {
              ok: false,
              error: attachmentError,
              fieldErrors: { referenceFile: attachmentError },
            },
            { status: 400 }
          );
        }

        const arrayBuffer = await fileEntry.arrayBuffer();
        attachmentData = {
          fileName: sanitizeFileName(fileEntry.name),
          mimeType: fileEntry.type || "application/octet-stream",
          sizeBytes: fileEntry.size,
          base64Data: Buffer.from(arrayBuffer).toString("base64"),
        };
      }
    } else {
      payload = (await request.json()) as BookingSubmissionPayload;
    }

    if (isLikelySpam(payload.companyWebsite, payload.formLoadedAt)) {
      return NextResponse.json(
        { ok: false, error: "Submission could not be verified." },
        { status: 400 }
      );
    }

    const fieldErrors = validateFullBooking(payload);
    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review and correct the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const service: BookingServiceSlug = payload.service;
    const sanitizedRequirements = sanitizeRequirements(
      service,
      payload.requirements as unknown as Record<string, unknown>
    );

    const preferredDate =
      service === "graphic-design"
        ? sanitizedRequirements.preferredDeliveryDate || ""
        : sanitizedRequirements.preferredDate || "";

    const location =
      service === "graphic-design"
        ? `${sanitizeText(payload.customer.city, 120)}, ${sanitizeText(payload.customer.country, 120)}`
        : sanitizedRequirements.location || "";

    const { booking, duplicate } = await createBooking({
      submissionToken: sanitizeText(payload.submissionToken, 100),
      service,
      fullName: sanitizeText(payload.customer.fullName, 150),
      email: sanitizeText(payload.customer.email, 200).toLowerCase(),
      phone: sanitizeText(payload.customer.phone, 40),
      companyOrganisation: sanitizeText(
        payload.customer.companyOrganisation,
        150
      ),
      preferredContactMethod: payload.customer
        .preferredContactMethod as PreferredContactMethod,
      country: sanitizeText(payload.customer.country, 120),
      city: sanitizeText(payload.customer.city, 120),
      preferredDate,
      location,
      estimatedBudget: sanitizedRequirements.estimatedBudget || "",
      requirements: sanitizedRequirements,
      attachment: attachmentData,
    });

    let emailStatus: {
      configured: boolean;
      customerEmailSent: boolean;
      adminEmailSent: boolean;
    } = {
      configured: Boolean(
        process.env.RESEND_API_KEY?.trim() ||
          process.env.ENQUIRY_WEBHOOK_URL?.trim()
      ),
      customerEmailSent: booking.customerEmailSent,
      adminEmailSent: booking.adminEmailSent,
    };

    if (!duplicate) {
      const dispatch = await sendBookingNotifications(booking);
      emailStatus = {
        configured: dispatch.configured,
        customerEmailSent: dispatch.customerEmailSent,
        adminEmailSent: dispatch.adminEmailSent,
      };
      await updateBookingEmailStatus(booking.id, {
        customerEmailSent: dispatch.customerEmailSent,
        adminEmailSent: dispatch.adminEmailSent,
      });
    }

    return NextResponse.json(
      {
        ok: true,
        duplicate,
        booking: {
          bookingReference: booking.bookingReference,
          service: booking.service,
          serviceLabel: booking.serviceLabel,
          fullName: booking.fullName,
          email: booking.email,
          preferredDate: booking.preferredDate,
          createdAt: booking.createdAt,
        },
        emailStatus: {
          configured: emailStatus.configured,
          customerEmailSent: emailStatus.customerEmailSent,
        },
      },
      { status: duplicate ? 200 : 201 }
    );
  } catch (err) {
    console.error("[POST /api/bookings] Error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not submit your booking enquiry right now. Please try again or contact Young Koncept directly.",
      },
      { status: 500 }
    );
  }
}
