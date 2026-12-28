import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  deleteBooking,
  getBookingById,
  updateBooking,
} from "@/lib/booking-db";
import {
  PREFERRED_CONTACT_METHODS,
  type BookingAdminUpdatePayload,
  type PreferredContactMethod,
} from "@/lib/booking-types";
import {
  isValidBookingStatus,
  sanitizeText,
} from "@/lib/booking-validation";

export const runtime = "nodejs";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const booking = await getBookingById(id);
  if (!booking) {
    return NextResponse.json(
      { ok: false, error: "Booking enquiry not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, booking });
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as Record<string, unknown>;
    const patch: BookingAdminUpdatePayload = {};

    if (body.status !== undefined) {
      if (!isValidBookingStatus(body.status)) {
        return NextResponse.json(
          { ok: false, error: "Invalid booking status." },
          { status: 400 }
        );
      }
      patch.status = body.status;
    }

    if (body.preferredContactMethod !== undefined) {
      if (
        typeof body.preferredContactMethod !== "string" ||
        !(PREFERRED_CONTACT_METHODS as readonly string[]).includes(
          body.preferredContactMethod
        )
      ) {
        return NextResponse.json(
          { ok: false, error: "Invalid preferred contact method." },
          { status: 400 }
        );
      }
      patch.preferredContactMethod =
        body.preferredContactMethod as PreferredContactMethod;
    }

    if (body.fullName !== undefined) patch.fullName = sanitizeText(body.fullName, 150);
    if (body.email !== undefined) patch.email = sanitizeText(body.email, 200).toLowerCase();
    if (body.phone !== undefined) patch.phone = sanitizeText(body.phone, 40);
    if (body.companyOrganisation !== undefined) {
      patch.companyOrganisation = sanitizeText(body.companyOrganisation, 150);
    }
    if (body.country !== undefined) patch.country = sanitizeText(body.country, 120);
    if (body.city !== undefined) patch.city = sanitizeText(body.city, 120);
    if (body.preferredDate !== undefined) patch.preferredDate = sanitizeText(body.preferredDate, 20);
    if (body.location !== undefined) patch.location = sanitizeText(body.location, 240);
    if (body.estimatedBudget !== undefined) patch.estimatedBudget = sanitizeText(body.estimatedBudget, 80);
    if (body.assignedTeamMember !== undefined) {
      patch.assignedTeamMember = sanitizeText(body.assignedTeamMember, 120);
    }
    if (body.consultationDate !== undefined) {
      patch.consultationDate = sanitizeText(body.consultationDate, 30);
    }
    if (body.quotedAmount !== undefined) {
      patch.quotedAmount = sanitizeText(body.quotedAmount, 60);
    }
    if (body.quotationNotes !== undefined) {
      patch.quotationNotes = sanitizeText(body.quotationNotes, 3000);
    }
    if (body.internalNotes !== undefined) {
      patch.internalNotes = sanitizeText(body.internalNotes, 4000);
    }
    if (body.lastContactDate !== undefined) {
      patch.lastContactDate = sanitizeText(body.lastContactDate, 30);
    }

    const updated = await updateBooking(id, patch);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Booking enquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, booking: updated });
  } catch (err) {
    console.error("[PATCH /api/admin/bookings/[id]] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to update booking enquiry." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteBooking(id);
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Booking enquiry not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[DELETE /api/admin/bookings/[id]] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to delete booking enquiry." },
      { status: 500 }
    );
  }
}
