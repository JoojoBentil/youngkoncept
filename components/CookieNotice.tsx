"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "yk_cookie_notice_v1";

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, []);

  const handleDismiss = (preference: "essential") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, preference);
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Privacy and cookie notice"
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl rounded-sm border border-ivory-border bg-white p-5 shadow-editorial sm:bottom-6 sm:left-6 sm:right-auto"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-charcoal sm:text-sm">
          We use only strictly necessary browser storage to support site
          functionality. No advertising or third-party tracking cookies are
          loaded. Read our{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-forest underline decoration-emerald-brand underline-offset-4 hover:text-emerald-dark"
          >
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={() => handleDismiss("essential")}
          className="btn-primary shrink-0 px-4 py-2 text-xs"
        >
          Acknowledge
        </button>
      </div>
    </aside>
  );
}
