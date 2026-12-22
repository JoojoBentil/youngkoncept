import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  dispatchEnquiry,
  isLikelySpam,
  validateQuote,
  type QuotePayload,
} from "@/lib/enquiries";

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (!checkRateLimit(`quote:${clientIp}`)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many quotation requests were submitted recently. Please wait a few minutes or reach us directly on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as QuotePayload;

    if (isLikelySpam(body.companyWebsite, body.formLoadedAt)) {
      return NextResponse.json(
        { ok: false, error: "Submission could not be verified." },
        { status: 400 }
      );
    }

    const fieldErrors = validateQuote(body);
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
      `New Quotation Request — YOUNG KONCEPT`,
      `Full Name: ${body.fullName.trim()}`,
      `Email: ${body.email.trim()}`,
      `Telephone: ${body.telephone.trim()}`,
      `Company Name: ${body.companyName?.trim() || "Not specified"}`,
      `Service Required: ${body.serviceRequired.trim()}`,
      `Preferred Project Date: ${body.preferredProjectDate.trim()}`,
      `Estimated Budget: ${body.estimatedBudget?.trim() || "Not specified"}`,
      `Project Description:\n${body.projectDescription.trim()}`,
      `Additional Information:\n${body.additionalInformation?.trim() || "None"}`,
    ].join("\n");

    const dispatch = await dispatchEnquiry(
      "quote",
      `[Quotation Request] ${body.serviceRequired.trim()} — ${body.fullName.trim()}`,
      summaryText,
      {
        fullName: body.fullName.trim(),
        email: body.email.trim(),
        telephone: body.telephone.trim(),
        companyName: body.companyName?.trim() || "",
        serviceRequired: body.serviceRequired.trim(),
        preferredProjectDate: body.preferredProjectDate.trim(),
        estimatedBudget: body.estimatedBudget?.trim() || "",
        projectDescription: body.projectDescription.trim(),
        additionalInformation: body.additionalInformation?.trim() || "",
      }
    );

    if (dispatch.delivered) {
      return NextResponse.json({
        ok: true,
        delivered: true,
        message:
          "Thank you. Your quotation request has been received by Young Koncept. Our team will review your brief and respond with next steps.",
      });
    }

    return NextResponse.json({
      ok: true,
      delivered: false,
      message:
        "Your quotation brief has been validated. Automated email dispatch is not yet configured on this server — please send your prepared quotation directly via WhatsApp or Email below so our team receives it immediately.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not process your quotation request right now. Please contact us directly by telephone, email, or WhatsApp.",
      },
      { status: 500 }
    );
  }
}
