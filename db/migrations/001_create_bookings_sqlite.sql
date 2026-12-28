-- SQLite Migration: 001_create_bookings_sqlite.sql
-- Young Koncept Booking & Project Enquiry System (local/self-hosted SQLite)

CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  booking_reference TEXT NOT NULL UNIQUE,
  submission_token TEXT UNIQUE,
  service TEXT NOT NULL CHECK (service IN ('photography', 'videography', 'graphic-design')),
  status TEXT NOT NULL DEFAULT 'New Enquiry',

  -- Customer Information
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  company_organisation TEXT NOT NULL DEFAULT '',
  preferred_contact_method TEXT NOT NULL DEFAULT 'Email',
  country TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',

  -- Indexed summary columns extracted from service-specific requirements
  preferred_date TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  estimated_budget TEXT NOT NULL DEFAULT '',
  requirements_json TEXT NOT NULL,

  -- Optional Reference Attachment (base64 payload, max 5MB validated)
  attachment_name TEXT,
  attachment_mime TEXT,
  attachment_size INTEGER,
  attachment_data TEXT,

  -- Admin-only workflow fields (never returned by public APIs)
  assigned_team_member TEXT NOT NULL DEFAULT '',
  consultation_date TEXT NOT NULL DEFAULT '',
  quoted_amount TEXT NOT NULL DEFAULT '',
  quotation_notes TEXT NOT NULL DEFAULT '',
  internal_notes TEXT NOT NULL DEFAULT '',
  last_contact_date TEXT NOT NULL DEFAULT '',

  -- Email delivery tracking
  customer_email_sent INTEGER NOT NULL DEFAULT 0,
  admin_email_sent INTEGER NOT NULL DEFAULT 0,

  -- Timestamps (ISO-8601 UTC strings)
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_bookings_service ON bookings (service);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings (status);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_email_service_date ON bookings (email, service, preferred_date);
