import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { listBookings } from "@/lib/booking-db";

export const runtime = "nodejs";

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? "");
  // Prevent CSV formula injection in Excel / Google Sheets
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const bookings = await listBookings({
      search: searchParams.get("search") || undefined,
      service: searchParams.get("service") || undefined,
      status: searchParams.get("status") || undefined,
      dateFrom: searchParams.get("dateFrom") || undefined,
      dateTo: searchParams.get("dateTo") || undefined,
    });

    const headers = [
      "Booking Reference",
      "Submission Date",
      "Status",
      "Service",
      "Full Name",
      "Email",
      "Phone",
      "Company / Organisation",
      "Preferred Contact",
      "City",
      "Country",
      "Preferred Date",
      "Location",
      "Estimated Budget",
      "Assigned Team Member",
      "Consultation Date",
      "Quoted Amount",
      "Quotation Notes",
      "Last Contact Date",
      "Internal Notes",
      "Reference File",
      "Service Requirements",
    ];

    const rows = bookings.map((b) => [
      b.bookingReference,
      b.createdAt,
      b.status,
      b.serviceLabel,
      b.fullName,
      b.email,
      b.phone,
      b.companyOrganisation,
      b.preferredContactMethod,
      b.city,
      b.country,
      b.preferredDate,
      b.location,
      b.estimatedBudget,
      b.assignedTeamMember,
      b.consultationDate,
      b.quotedAmount,
      b.quotationNotes,
      b.lastContactDate,
      b.internalNotes,
      b.attachmentName || "",
      JSON.stringify(b.requirements),
    ]);

    const csvLines = [
      headers.map(escapeCsvCell).join(","),
      ...rows.map((r) => r.map(escapeCsvCell).join(",")),
    ];

    const dateStamp = new Date().toISOString().slice(0, 10);
    return new NextResponse(`\uFEFF${csvLines.join("\r\n")}`, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="young-koncept-bookings-${dateStamp}.csv"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (err) {
    console.error("[GET /api/admin/bookings/export] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to export bookings CSV." },
      { status: 500 }
    );
  }
}
