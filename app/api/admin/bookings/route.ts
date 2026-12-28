import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  getActiveDatabaseDriver,
  getBookingStats,
  listBookings,
} from "@/lib/booking-db";

export const runtime = "nodejs";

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
    const search = searchParams.get("search") || undefined;
    const service = searchParams.get("service") || undefined;
    const status = searchParams.get("status") || undefined;
    const dateFrom = searchParams.get("dateFrom") || undefined;
    const dateTo = searchParams.get("dateTo") || undefined;

    const [bookings, stats] = await Promise.all([
      listBookings({ search, service, status, dateFrom, dateTo }),
      getBookingStats(),
    ]);

    return NextResponse.json({
      ok: true,
      bookings,
      stats,
      databaseDriver: getActiveDatabaseDriver(),
    });
  } catch (err) {
    console.error("[GET /api/admin/bookings] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to load booking enquiries." },
      { status: 500 }
    );
  }
}
