"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { CloseIcon } from "@/components/Icons";
import type { BookingStats } from "@/lib/booking-db";
import {
  BOOKING_SERVICES,
  BOOKING_STATUSES,
  PREFERRED_CONTACT_METHODS,
  type BookingRecord,
  type BookingStatus,
  type PreferredContactMethod,
} from "@/lib/booking-types";

interface AdminBookingsDashboardProps {
  adminEmail: string;
  initialBookings: BookingRecord[];
  initialStats: BookingStats;
  databaseDriver: "postgresql" | "sqlite";
}

function getStatusBadgeClass(status: BookingStatus): string {
  switch (status) {
    case "New Enquiry":
      return "bg-emerald-brand/15 text-forest border-emerald-brand/30";
    case "Under Review":
    case "Consultation Required":
      return "bg-amber-50 text-amber-900 border-amber-200";
    case "Quotation Preparation":
    case "Quotation Sent":
    case "Awaiting Client Approval":
      return "bg-blue-50 text-blue-900 border-blue-200";
    case "Approved":
    case "Confirmed":
    case "In Progress":
      return "bg-forest text-white border-forest";
    case "Completed":
      return "bg-leaf/20 text-forest border-leaf/40";
    case "Cancelled":
      return "bg-red-50 text-red-800 border-red-200";
    default:
      return "bg-ivory text-charcoal border-ivory-border";
  }
}

function formatDateDisplay(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatRequirementKey(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase());
}

export default function AdminBookingsDashboard({
  adminEmail,
  initialBookings,
  initialStats,
  databaseDriver,
}: AdminBookingsDashboardProps) {
  const router = useRouter();
  const [bookings, setBookings] = useState<BookingRecord[]>(initialBookings);
  const [stats, setStats] = useState<BookingStats>(initialStats);
  const [loading, setLoading] = useState(false);

  // Filters
  const [search, setSearch] = useState("");
  const [serviceFilter, setServiceFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  // Selected booking modal state
  const [selected, setSelected] = useState<BookingRecord | null>(null);
  const [editState, setEditState] = useState<{
    status: BookingStatus;
    fullName: string;
    email: string;
    phone: string;
    companyOrganisation: string;
    preferredContactMethod: PreferredContactMethod;
    country: string;
    city: string;
    preferredDate: string;
    location: string;
    estimatedBudget: string;
    assignedTeamMember: string;
    consultationDate: string;
    quotedAmount: string;
    quotationNotes: string;
    internalNotes: string;
    lastContactDate: string;
  } | null>(null);

  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const buildFilterQuery = useCallback(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (serviceFilter !== "all") params.set("service", serviceFilter);
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (dateFrom) params.set("dateFrom", dateFrom);
    if (dateTo) params.set("dateTo", dateTo);
    return params.toString();
  }, [search, serviceFilter, statusFilter, dateFrom, dateTo]);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const qs = buildFilterQuery();
      const response = await fetch(`/api/admin/bookings${qs ? `?${qs}` : ""}`, {
        cache: "no-store",
      });
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await response.json();
      if (data.ok) {
        setBookings(data.bookings);
        setStats(data.stats);
      }
    } finally {
      setLoading(false);
    }
  }, [buildFilterQuery, router]);

  // Refetch when dropdown/date filters change
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchBookings();
    }, 220);
    return () => clearTimeout(timer);
  }, [fetchBookings]);

  const openBooking = (record: BookingRecord) => {
    setSelected(record);
    setEditState({
      status: record.status,
      fullName: record.fullName,
      email: record.email,
      phone: record.phone,
      companyOrganisation: record.companyOrganisation,
      preferredContactMethod: record.preferredContactMethod,
      country: record.country,
      city: record.city,
      preferredDate: record.preferredDate,
      location: record.location,
      estimatedBudget: record.estimatedBudget,
      assignedTeamMember: record.assignedTeamMember,
      consultationDate: record.consultationDate,
      quotedAmount: record.quotedAmount,
      quotationNotes: record.quotationNotes,
      internalNotes: record.internalNotes,
      lastContactDate: record.lastContactDate,
    });
    setSaveFeedback(null);
    setConfirmDelete(false);
  };

  const closeModal = () => {
    setSelected(null);
    setEditState(null);
    setSaveFeedback(null);
    setConfirmDelete(false);
  };

  const handleSave = async () => {
    if (!selected || !editState || saving) return;
    setSaving(true);
    setSaveFeedback(null);
    try {
      const response = await fetch(`/api/admin/bookings/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editState),
      });
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setSaveFeedback({
          type: "error",
          text: data.error || "Failed to save changes.",
        });
        return;
      }

      setSelected(data.booking);
      setSaveFeedback({ type: "success", text: "Enquiry updated successfully." });
      await fetchBookings();
    } catch {
      setSaveFeedback({
        type: "error",
        text: "Network error while saving changes.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selected || deleting) return;
    setDeleting(true);
    try {
      const response = await fetch(`/api/admin/bookings/${selected.id}`, {
        method: "DELETE",
      });
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await response.json();
      if (response.ok && data.ok) {
        closeModal();
        await fetchBookings();
      } else {
        setSaveFeedback({
          type: "error",
          text: data.error || "Could not delete enquiry.",
        });
      }
    } finally {
      setDeleting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const resetFilters = () => {
    setSearch("");
    setServiceFilter("all");
    setStatusFilter("all");
    setDateFrom("");
    setDateTo("");
  };

  const exportUrl = `/api/admin/bookings/export${
    buildFilterQuery() ? `?${buildFilterQuery()}` : ""
  }`;

  return (
    <div className="space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-ivory-border pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Young Koncept Administration</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-forest sm:text-4xl">
            Booking Enquiries Dashboard
          </h1>
          <p className="mt-1 text-xs text-charcoal-muted">
            Signed in as <strong className="text-forest">{adminEmail}</strong> ·
            Storage:{" "}
            <span className="uppercase">{databaseDriver}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a href={exportUrl} className="btn-primary px-4 py-2.5 text-xs">
            Export CSV
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-outline px-4 py-2.5 text-xs"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-ivory-border bg-white p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-editorial text-charcoal-muted">
            Total Enquiries
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-forest">
            {stats.total}
          </p>
        </div>
        <div className="rounded-lg border border-emerald-brand/30 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-editorial text-emerald-dark">
            New Enquiries
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-forest">
            {stats.newEnquiries}
          </p>
        </div>
        <div className="rounded-lg border border-ivory-border bg-white p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-editorial text-charcoal-muted">
            Review &amp; Quotation
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-forest">
            {stats.inProgressPipeline}
          </p>
        </div>
        <div className="rounded-lg border border-ivory-border bg-white p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-editorial text-charcoal-muted">
            Confirmed / Completed
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-forest">
            {stats.confirmedOrCompleted}
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="rounded-xl border border-ivory-border bg-white p-5 shadow-card">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <label
              htmlFor="admin-search"
              className="block text-xs font-semibold uppercase tracking-wide text-forest"
            >
              Search Customer or Reference
            </label>
            <input
              id="admin-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Name, YK-2026..., or email"
              className="mt-1.5 w-full rounded-sm border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white"
            />
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="admin-service"
              className="block text-xs font-semibold uppercase tracking-wide text-forest"
            >
              Service
            </label>
            <select
              id="admin-service"
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-ivory-border bg-ivory/40 px-3 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white"
            >
              <option value="all">All Services</option>
              {BOOKING_SERVICES.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="admin-status"
              className="block text-xs font-semibold uppercase tracking-wide text-forest"
            >
              Booking Status
            </label>
            <select
              id="admin-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-ivory-border bg-ivory/40 px-3 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white"
            >
              <option value="all">All Statuses</option>
              {BOOKING_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="admin-date-from"
              className="block text-xs font-semibold uppercase tracking-wide text-forest"
            >
              Submitted From
            </label>
            <input
              id="admin-date-from"
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-ivory-border bg-ivory/40 px-3 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white"
            />
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="admin-date-to"
              className="block text-xs font-semibold uppercase tracking-wide text-forest"
            >
              Submitted To
            </label>
            <input
              id="admin-date-to"
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-ivory-border bg-ivory/40 px-3 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white"
            />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-ivory-border pt-3 text-xs text-charcoal-muted">
          <span>
            {loading
              ? "Updating enquiries..."
              : `Showing ${bookings.length} enquiry${bookings.length === 1 ? "" : "ies"}`}
          </span>
          {(search || serviceFilter !== "all" || statusFilter !== "all" || dateFrom || dateTo) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-emerald-dark underline underline-offset-4 hover:text-forest"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Bookings Table */}
      <div className="overflow-hidden rounded-xl border border-ivory-border bg-white shadow-card">
        {bookings.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-serif text-xl font-semibold text-forest">
              No booking enquiries found
            </p>
            <p className="mt-2 text-sm text-charcoal-muted">
              Try adjusting your search or filter criteria, or wait for new
              enquiries submitted via /book-now.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ivory-border bg-ivory/60 text-xs font-semibold uppercase tracking-wide text-forest">
                  <th className="px-5 py-3.5">Reference</th>
                  <th className="px-5 py-3.5">Customer</th>
                  <th className="px-5 py-3.5">Service</th>
                  <th className="px-5 py-3.5">Preferred Date</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Assigned / Quote</th>
                  <th className="px-5 py-3.5">Submitted</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-border">
                {bookings.map((b) => (
                  <tr
                    key={b.id}
                    className="transition-colors hover:bg-ivory/40"
                  >
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-forest">
                      {b.bookingReference}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-charcoal">{b.fullName}</p>
                      <p className="text-xs text-charcoal-muted">{b.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-medium text-forest">
                        {b.serviceLabel}
                      </span>
                      {b.hasAttachment && (
                        <span className="ml-2 inline-block rounded bg-ivory-dark px-1.5 py-0.5 text-[10px] font-medium text-forest">
                          File
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-charcoal-muted">
                      {b.preferredDate || "—"}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${getStatusBadgeClass(
                          b.status
                        )}`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal-muted">
                      <p>{b.assignedTeamMember || "Unassigned"}</p>
                      {b.quotedAmount && (
                        <p className="font-semibold text-forest">
                          {b.quotedAmount}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal-muted">
                      {formatDateDisplay(b.createdAt)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => openBooking(b)}
                        className="rounded-sm border border-forest/30 px-3 py-1.5 text-xs font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white"
                      >
                        View / Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Enquiry Detail & Management Modal */}
      {selected && editState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-charcoal/60 p-4 backdrop-blur-sm sm:p-6"
        >
          <div className="my-6 w-full max-w-4xl rounded-xl border border-ivory-border bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-ivory-border bg-forest px-6 py-5 text-white rounded-t-xl">
              <div>
                <p className="text-xs font-semibold uppercase tracking-editorial text-leaf">
                  {selected.serviceLabel} · Submitted{" "}
                  {formatDateDisplay(selected.createdAt)}
                </p>
                <h2
                  id="booking-modal-title"
                  className="mt-1 font-serif text-2xl font-semibold text-white"
                >
                  {selected.bookingReference} — {selected.fullName}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close booking details"
                className="rounded-sm border border-white/20 p-2 text-white hover:border-leaf hover:text-leaf"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[78vh] space-y-8 overflow-y-auto p-6 sm:p-8">
              {/* Workflow & Internal Management */}
              <div className="rounded-lg border border-emerald-brand/30 bg-ivory/60 p-5">
                <h3 className="font-serif text-lg font-semibold text-forest">
                  Workflow &amp; Internal Tracking
                </h3>
                <p className="mt-1 text-xs text-charcoal-muted">
                  Internal notes and workflow fields are strictly for studio
                  administrators and are never exposed to customers.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label
                      htmlFor="edit-status"
                      className="block text-xs font-semibold uppercase tracking-wide text-forest"
                    >
                      Booking Status
                    </label>
                    <select
                      id="edit-status"
                      value={editState.status}
                      onChange={(e) =>
                        setEditState({
                          ...editState,
                          status: e.target.value as BookingStatus,
                        })
                      }
                      className="mt-1.5 w-full rounded-sm border border-ivory-border bg-white px-3 py-2 text-sm text-charcoal focus:border-forest"
                    >
                      {BOOKING_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="edit-assigned"
                      className="block text-xs font-semibold uppercase tracking-wide text-forest"
                    >
                      Assigned Team Member
                    </label>
                    <input
                      id="edit-assigned"
                      type="text"
                      value={editState.assignedTeamMember}
                      onChange={(e) =>
                        setEditState({
                          ...editState,
                          assignedTeamMember: e.target.value,
                        })
                      }
                      placeholder="e.g. Lead Photographer"
                      className="mt-1.5 w-full rounded-sm border border-ivory-border bg-white px-3 py-2 text-sm text-charcoal focus:border-forest"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="edit-consultation"
                      className="block text-xs font-semibold uppercase tracking-wide text-forest"
                    >
                      Consultation Date
                    </label>
                    <input
                      id="edit-consultation"
                      type="date"
                      value={editState.consultationDate}
                      onChange={(e) =>
                        setEditState({
                          ...editState,
                          consultationDate: e.target.value,
                        })
                      }
                      className="mt-1.5 w-full rounded-sm border border-ivory-border bg-white px-3 py-2 text-sm text-charcoal focus:border-forest"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="edit-quoted"
                      className="block text-xs font-semibold uppercase tracking-wide text-forest"
                    >
                      Quoted Amount
                    </label>
                    <input
                      id="edit-quoted"
                      type="text"
                      value={editState.quotedAmount}
                      onChange={(e) =>
                        setEditState({
                          ...editState,
                          quotedAmount: e.target.value,
                        })
                      }
                      placeholder="e.g. £1,450"
                      className="mt-1.5 w-full rounded-sm border border-ivory-border bg-white px-3 py-2 text-sm text-charcoal focus:border-forest"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="edit-last-contact"
                      className="block text-xs font-semibold uppercase tracking-wide text-forest"
                    >
                      Last Contact Date
                    </label>
                    <input
                      id="edit-last-contact"
                      type="date"
                      value={editState.lastContactDate}
                      onChange={(e) =>
                        setEditState({
                          ...editState,
                          lastContactDate: e.target.value,
                        })
                      }
                      className="mt-1.5 w-full rounded-sm border border-ivory-border bg-white px-3 py-2 text-sm text-charcoal focus:border-forest"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-3">
                    <label
                      htmlFor="edit-quotation-notes"
                      className="block text-xs font-semibold uppercase tracking-wide text-forest"
                    >
                      Quotation Notes
                    </label>
                    <textarea
                      id="edit-quotation-notes"
                      rows={2}
                      value={editState.quotationNotes}
                      onChange={(e) =>
                        setEditState({
                          ...editState,
                          quotationNotes: e.target.value,
                        })
                      }
                      placeholder="Package breakdown, deliverables included, validity period..."
                      className="mt-1.5 w-full resize-y rounded-sm border border-ivory-border bg-white px-3 py-2 text-sm text-charcoal focus:border-forest"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-3">
                    <label
                      htmlFor="edit-internal-notes"
                      className="block text-xs font-semibold uppercase tracking-wide text-forest"
                    >
                      Internal Notes{" "}
                      <span className="font-normal text-charcoal-muted">
                        (Admin only — not visible to client)
                      </span>
                    </label>
                    <textarea
                      id="edit-internal-notes"
                      rows={3}
                      value={editState.internalNotes}
                      onChange={(e) =>
                        setEditState({
                          ...editState,
                          internalNotes: e.target.value,
                        })
                      }
                      placeholder="Crew availability, equipment notes, follow-up reminders..."
                      className="mt-1.5 w-full resize-y rounded-sm border border-ivory-border bg-white px-3 py-2 text-sm text-charcoal focus:border-forest"
                    />
                  </div>
                </div>
              </div>

              {/* Editable Customer Information */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-forest">
                  Customer Information
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-charcoal-muted">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={editState.fullName}
                      onChange={(e) =>
                        setEditState({ ...editState, fullName: e.target.value })
                      }
                      className="mt-1 w-full rounded-sm border border-ivory-border bg-ivory/30 px-3 py-2 text-sm text-charcoal focus:border-forest focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal-muted">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={editState.email}
                      onChange={(e) =>
                        setEditState({ ...editState, email: e.target.value })
                      }
                      className="mt-1 w-full rounded-sm border border-ivory-border bg-ivory/30 px-3 py-2 text-sm text-charcoal focus:border-forest focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal-muted">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={editState.phone}
                      onChange={(e) =>
                        setEditState({ ...editState, phone: e.target.value })
                      }
                      className="mt-1 w-full rounded-sm border border-ivory-border bg-ivory/30 px-3 py-2 text-sm text-charcoal focus:border-forest focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal-muted">
                      Company / Organisation
                    </label>
                    <input
                      type="text"
                      value={editState.companyOrganisation}
                      onChange={(e) =>
                        setEditState({
                          ...editState,
                          companyOrganisation: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-sm border border-ivory-border bg-ivory/30 px-3 py-2 text-sm text-charcoal focus:border-forest focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal-muted">
                      Preferred Contact Method
                    </label>
                    <select
                      value={editState.preferredContactMethod}
                      onChange={(e) =>
                        setEditState({
                          ...editState,
                          preferredContactMethod: e.target
                            .value as PreferredContactMethod,
                        })
                      }
                      className="mt-1 w-full rounded-sm border border-ivory-border bg-ivory/30 px-3 py-2 text-sm text-charcoal focus:border-forest focus:bg-white"
                    >
                      {PREFERRED_CONTACT_METHODS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal-muted">
                      City / Country
                    </label>
                    <div className="mt-1 grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        aria-label="City"
                        value={editState.city}
                        onChange={(e) =>
                          setEditState({ ...editState, city: e.target.value })
                        }
                        className="w-full rounded-sm border border-ivory-border bg-ivory/30 px-2.5 py-2 text-sm text-charcoal focus:border-forest focus:bg-white"
                      />
                      <input
                        type="text"
                        aria-label="Country"
                        value={editState.country}
                        onChange={(e) =>
                          setEditState({ ...editState, country: e.target.value })
                        }
                        className="w-full rounded-sm border border-ivory-border bg-ivory/30 px-2.5 py-2 text-sm text-charcoal focus:border-forest focus:bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal-muted">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={editState.preferredDate}
                      onChange={(e) =>
                        setEditState({
                          ...editState,
                          preferredDate: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-sm border border-ivory-border bg-ivory/30 px-3 py-2 text-sm text-charcoal focus:border-forest focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal-muted">
                      Location
                    </label>
                    <input
                      type="text"
                      value={editState.location}
                      onChange={(e) =>
                        setEditState({ ...editState, location: e.target.value })
                      }
                      className="mt-1 w-full rounded-sm border border-ivory-border bg-ivory/30 px-3 py-2 text-sm text-charcoal focus:border-forest focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal-muted">
                      Estimated Budget
                    </label>
                    <input
                      type="text"
                      value={editState.estimatedBudget}
                      onChange={(e) =>
                        setEditState({
                          ...editState,
                          estimatedBudget: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-sm border border-ivory-border bg-ivory/30 px-3 py-2 text-sm text-charcoal focus:border-forest focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Submitted Service Requirements */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-forest">
                  Submitted Project Brief ({selected.serviceLabel})
                </h3>
                <dl className="mt-4 grid gap-4 rounded-lg border border-ivory-border bg-ivory/30 p-5 text-sm sm:grid-cols-2">
                  {Object.entries(selected.requirements)
                    .filter(([, val]) => Boolean(val && val.trim()))
                    .map(([key, val]) => {
                      const isLong =
                        key === "requirements" ||
                        key === "projectDescription" ||
                        key === "additionalNotes";
                      return (
                        <div key={key} className={isLong ? "sm:col-span-2" : ""}>
                          <dt className="text-xs font-medium text-charcoal-muted">
                            {formatRequirementKey(key)}
                          </dt>
                          <dd className="mt-1 whitespace-pre-line text-charcoal">
                            {val}
                          </dd>
                        </div>
                      );
                    })}
                </dl>

                {selected.hasAttachment && selected.attachmentName && (
                  <div className="mt-4 flex items-center justify-between rounded-lg border border-ivory-border bg-white p-4 text-sm">
                    <div>
                      <p className="font-medium text-forest">
                        Reference File: {selected.attachmentName}
                      </p>
                      <p className="text-xs text-charcoal-muted">
                        {selected.attachmentSize
                          ? `${(selected.attachmentSize / 1024).toFixed(0)} KB`
                          : ""}
                      </p>
                    </div>
                    <a
                      href={`/api/admin/bookings/${selected.id}/attachment`}
                      className="btn-outline px-4 py-2 text-xs"
                    >
                      Download Attachment
                    </a>
                  </div>
                )}
              </div>

              {/* Feedback Banner */}
              {saveFeedback && (
                <div
                  role="alert"
                  className={`rounded-sm border p-3.5 text-sm ${
                    saveFeedback.type === "success"
                      ? "border-emerald-700/30 bg-emerald-50 text-emerald-900"
                      : "border-red-300 bg-red-50 text-red-800"
                  }`}
                >
                  {saveFeedback.text}
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex flex-col-reverse items-stretch justify-between gap-4 border-t border-ivory-border pt-5 sm:flex-row sm:items-center">
                <div>
                  {!confirmDelete ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      className="text-xs font-semibold text-red-700 underline underline-offset-4 hover:text-red-900"
                    >
                      Delete Enquiry
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 rounded-sm border border-red-300 bg-red-50 px-3 py-2 text-xs">
                      <span className="font-medium text-red-800">
                        Permanently delete?
                      </span>
                      <button
                        type="button"
                        onClick={handleDelete}
                        disabled={deleting}
                        className="rounded-sm bg-red-700 px-3 py-1 font-semibold text-white hover:bg-red-800 disabled:opacity-60"
                      >
                        {deleting ? "Deleting..." : "Confirm Delete"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="text-charcoal-muted hover:text-charcoal"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="btn-outline px-5 py-2.5 text-xs"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="btn-primary px-6 py-2.5 text-xs disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
