import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AdminLoginForm from "@/components/AdminLoginForm";
import { getAdminSession, isAdminAuthConfigured } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin/bookings");
  }

  const configured = isAdminAuthConfigured();

  return (
    <section className="section-padding bg-ivory">
      <div className="container-agency">
        <div className="mx-auto max-w-md rounded-xl border border-ivory-border bg-white p-8 shadow-editorial sm:p-10">
          <p className="eyebrow">Young Koncept Studio</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-forest">
            Admin Sign In
          </h1>
          <p className="mt-2 text-sm text-charcoal-muted">
            Authorised administrators only. Sign in to review and manage client
            booking enquiries.
          </p>

          <div className="mt-8">
            <AdminLoginForm configured={configured} />
          </div>
        </div>
      </div>
    </section>
  );
}
