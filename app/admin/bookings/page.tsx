import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AdminBookingsDashboard from "@/components/AdminBookingsDashboard";
import { getAdminSession } from "@/lib/admin-auth";
import {
  getActiveDatabaseDriver,
  getBookingStats,
  listBookings,
} from "@/lib/booking-db";

export const metadata: Metadata = {
  title: "Admin Bookings Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [bookings, stats] = await Promise.all([
    listBookings(),
    getBookingStats(),
  ]);

  return (
    <section className="section-padding bg-ivory">
      <div className="container-agency">
        <AdminBookingsDashboard
          adminEmail={session.email}
          initialBookings={bookings}
          initialStats={stats}
          databaseDriver={getActiveDatabaseDriver()}
        />
      </div>
    </section>
  );
}
