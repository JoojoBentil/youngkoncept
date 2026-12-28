"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function AdminLoginForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!configured || submitting) return;

    setError("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        setError(data.error || "Sign in failed. Please check your credentials.");
        return;
      }

      router.push("/admin/bookings");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!configured) {
    return (
      <div className="rounded-lg border border-amber-300 bg-amber-50 p-6 text-sm text-amber-950">
        <h2 className="font-serif text-lg font-semibold text-amber-950">
          Admin Authentication Setup Required
        </h2>
        <p className="mt-2 leading-relaxed">
          To protect the Young Koncept Booking Dashboard, configure the following
          environment variables in <code className="rounded bg-amber-100 px-1.5 py-0.5 text-xs">.env.local</code>{" "}
          (or your Vercel Project Settings) and restart the server:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 font-mono text-xs">
          <li>ADMIN_EMAIL</li>
          <li>ADMIN_PASSWORD</li>
          <li>ADMIN_SESSION_SECRET (at least 16 characters)</li>
        </ul>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="admin-email"
          className="block text-sm font-medium text-forest"
        >
          Admin Email
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          autoComplete="username"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@youngkoncept.com"
          className="mt-2 w-full rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-forest focus:bg-white"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="block text-sm font-medium text-forest"
        >
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="mt-2 w-full rounded-sm border border-ivory-border bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-forest focus:bg-white"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-sm border border-red-300 bg-red-50 p-3.5 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Signing In..." : "Sign In to Bookings Dashboard"}
      </button>
    </form>
  );
}
