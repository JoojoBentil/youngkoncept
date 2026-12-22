import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  dispatchEnquiry,
  isLikelySpam,
  validateContact,
  type ContactPayload,
} from "@/lib/enquiries";

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (!checkRateLimit(`contact:${clientIp}`)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiries were submitted in a short period. Please wait a few minutes or reach us directly on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    if (isLikelySpam(body.companyWebsite, body.formLoadedAt)) {
      return NextResponse.json(
        { ok: false, error: "Submission could not be verified." },
        { status: 400 }
      );
    }

    const fieldErrors = validateContact(body);
    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please correct the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const summaryText = [
      `New Contact Enquiry — YOUNG KONCEPT`,
      `Full Name: ${body.fullName.trim()}`,
      `Email: ${body.email.trim()}`,
      `Phone: ${body.phone.trim()}`,
      `Subject: ${body.subject.trim()}`,
      `Service Required: ${body.serviceRequired.trim()}`,
      `Message:\n${body.message.trim()}`,
    ].join("\n");

    const dispatch = await dispatchEnquiry(
      "contact",
      `[Contact] ${body.subject.trim()} — ${body.fullName.trim()}`,
      summaryText,
      {
        fullName: body.fullName.trim(),
        email: body.email.trim(),
        phone: body.phone.trim(),
        subject: body.subject.trim(),
        serviceRequired: body.serviceRequired.trim(),
        message: body.message.trim(),
      }
    );

    if (dispatch.delivered) {
      return NextResponse.json({
        ok: true,
        delivered: true,
        message:
          "Thank you. Your enquiry has been sent to the Young Koncept studio team and we will respond promptly.",
      });
    }

    return NextResponse.json({
      ok: true,
      delivered: false,
      message:
        "Your enquiry details have been validated. Automated email dispatch is not yet configured on this server — please send your prepared enquiry directly via WhatsApp or Email below so our team receives it immediately.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not process your enquiry right now. Please contact us directly by telephone, email, or WhatsApp.",
      },
      { status: 500 }
    );
  }
}
