import crypto from "crypto";
import fs from "fs";
import path from "path";
import type { Pool as PgPool } from "pg";
import {
  getBookingServiceTitle,
  type BookingAdminUpdatePayload,
  type BookingRecord,
  type BookingServiceSlug,
  type BookingStatus,
  type PreferredContactMethod,
} from "./booking-types";

export interface CreateBookingInput {
  submissionToken: string;
  service: BookingServiceSlug;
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
  requirements: Record<string, string>;
  attachment?: {
    fileName: string;
    mimeType: string;
    sizeBytes: number;
    base64Data: string;
  } | null;
}

export interface ListBookingsFilter {
  search?: string;
  service?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface BookingStats {
  total: number;
  newEnquiries: number;
  inProgressPipeline: number;
  confirmedOrCompleted: number;
}

interface RawRow {
  id: string;
  booking_reference: string;
  service: BookingServiceSlug;
  status: BookingStatus;
  full_name: string;
  email: string;
  phone: string;
  company_organisation: string;
  preferred_contact_method: PreferredContactMethod;
  country: string;
  city: string;
  preferred_date: string;
  location: string;
  estimated_budget: string;
  requirements_json: string;
  attachment_name: string | null;
  attachment_mime: string | null;
  attachment_size: number | null;
  assigned_team_member: string;
  consultation_date: string;
  quoted_amount: string;
  quotation_notes: string;
  internal_notes: string;
  last_contact_date: string;
  customer_email_sent: boolean | number;
  admin_email_sent: boolean | number;
  created_at: string | Date;
  updated_at: string | Date;
}

function mapRowToBooking(row: RawRow): BookingRecord {
  let parsedRequirements: Record<string, string> = {};
  try {
    parsedRequirements = JSON.parse(row.requirements_json || "{}");
  } catch {
    parsedRequirements = {};
  }

  return {
    id: row.id,
    bookingReference: row.booking_reference,
    service: row.service,
    serviceLabel: getBookingServiceTitle(row.service),
    status: row.status,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    companyOrganisation: row.company_organisation || "",
    preferredContactMethod: row.preferred_contact_method || "Email",
    country: row.country || "",
    city: row.city || "",
    preferredDate: row.preferred_date || "",
    location: row.location || "",
    estimatedBudget: row.estimated_budget || "",
    requirements: parsedRequirements,
    attachmentName: row.attachment_name ?? null,
    attachmentMime: row.attachment_mime ?? null,
    attachmentSize: row.attachment_size ?? null,
    hasAttachment: Boolean(row.attachment_name),
    assignedTeamMember: row.assigned_team_member || "",
    consultationDate: row.consultation_date || "",
    quotedAmount: row.quoted_amount || "",
    quotationNotes: row.quotation_notes || "",
    internalNotes: row.internal_notes || "",
    lastContactDate: row.last_contact_date || "",
    customerEmailSent: Boolean(row.customer_email_sent),
    adminEmailSent: Boolean(row.admin_email_sent),
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
    updatedAt:
      row.updated_at instanceof Date
        ? row.updated_at.toISOString()
        : String(row.updated_at),
  };
}

export function generateBookingReference(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `YK-${y}${m}${d}-${suffix}`;
}

const SELECT_COLUMNS = `
  id, booking_reference, service, status,
  full_name, email, phone, company_organisation, preferred_contact_method, country, city,
  preferred_date, location, estimated_budget, requirements_json,
  attachment_name, attachment_mime, attachment_size,
  assigned_team_member, consultation_date, quoted_amount, quotation_notes, internal_notes, last_contact_date,
  customer_email_sent, admin_email_sent, created_at, updated_at
`;

// ---------------------------------------------------------------------------
// PostgreSQL Backend (used when DATABASE_URL is set — recommended for Vercel)
// ---------------------------------------------------------------------------
let pgPool: PgPool | null = null;
let pgSchemaReady: Promise<void> | null = null;

function getPostgresConnectionString(): string {
  return (
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.STORAGE_DATABASE_URL?.trim() ||
    ""
  );
}

async function getPgPool(): Promise<PgPool> {
  if (!pgPool) {
    const connectionString = getPostgresConnectionString();
    const { Pool } = await import("pg");
    pgPool = new Pool({
      connectionString,
      ssl:
        process.env.DATABASE_SSL === "false"
          ? false
          : connectionString.includes("localhost")
          ? false
          : { rejectUnauthorized: false },
    });
  }

  if (!pgSchemaReady) {
    const migrationSql = fs.readFileSync(
      path.join(process.cwd(), "db", "migrations", "001_create_bookings.sql"),
      "utf8"
    );
    pgSchemaReady = pgPool
      .query(migrationSql)
      .then(() => undefined)
      .catch((err) => {
        pgSchemaReady = null;
        throw err;
      });
  }

  await pgSchemaReady;
  return pgPool;
}

// ---------------------------------------------------------------------------
// SQLite Backend (zero-config local persistence using built-in node:sqlite)
// ---------------------------------------------------------------------------
interface SqliteDbLike {
  exec(sql: string): void;
  prepare(sql: string): {
    run(...params: unknown[]): { changes: number };
    get(...params: unknown[]): unknown;
    all(...params: unknown[]): unknown[];
  };
}

let sqliteDb: SqliteDbLike | null = null;

async function getSqliteDb(): Promise<SqliteDbLike> {
  if (sqliteDb) return sqliteDb;

  const sqliteModuleName = "node:sqlite";
  const sqliteMod = (await import(
    /* webpackIgnore: true */ sqliteModuleName
  )) as {
    DatabaseSync: new (location: string) => SqliteDbLike;
  };

  let dbPath = process.env.SQLITE_DB_PATH || "";
  if (!dbPath) {
    const localDataDir = path.join(process.cwd(), "data");
    try {
      fs.mkdirSync(localDataDir, { recursive: true });
      dbPath = path.join(localDataDir, "youngkoncept-bookings.db");
    } catch {
      dbPath = "/tmp/youngkoncept-bookings.db";
    }
  } else {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new sqliteMod.DatabaseSync(dbPath);
  const migrationSql = fs.readFileSync(
    path.join(
      process.cwd(),
      "db",
      "migrations",
      "001_create_bookings_sqlite.sql"
    ),
    "utf8"
  );
  db.exec(migrationSql);
  sqliteDb = db;
  return db;
}

function isPostgresConfigured(): boolean {
  return Boolean(getPostgresConnectionString());
}

export function getActiveDatabaseDriver(): "postgresql" | "sqlite" {
  return isPostgresConfigured() ? "postgresql" : "sqlite";
}

// ---------------------------------------------------------------------------
// Public Repository Operations
// ---------------------------------------------------------------------------
export async function createBooking(
  input: CreateBookingInput
): Promise<{ booking: BookingRecord; duplicate: boolean }> {
  const nowIso = new Date().toISOString();
  const tenMinutesAgoIso = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  const normalizedEmail = input.email.toLowerCase();

  if (isPostgresConfigured()) {
    const pool = await getPgPool();

    // 1. Idempotency check by submissionToken
    if (input.submissionToken) {
      const existingToken = await pool.query<RawRow>(
        `SELECT ${SELECT_COLUMNS} FROM bookings WHERE submission_token = $1 LIMIT 1`,
        [input.submissionToken]
      );
      if (existingToken.rows[0]) {
        return { booking: mapRowToBooking(existingToken.rows[0]), duplicate: true };
      }
    }

    // 2. Recent duplicate guard (same email + service + preferred date within 10 mins)
    const recentDup = await pool.query<RawRow>(
      `SELECT ${SELECT_COLUMNS} FROM bookings
       WHERE LOWER(email) = $1 AND service = $2 AND preferred_date = $3 AND created_at >= $4
       ORDER BY created_at DESC LIMIT 1`,
      [normalizedEmail, input.service, input.preferredDate, tenMinutesAgoIso]
    );
    if (recentDup.rows[0]) {
      return { booking: mapRowToBooking(recentDup.rows[0]), duplicate: true };
    }

    const id = crypto.randomUUID();
    const bookingReference = generateBookingReference();

    const insertRes = await pool.query<RawRow>(
      `INSERT INTO bookings (
        id, booking_reference, submission_token, service, status,
        full_name, email, phone, company_organisation, preferred_contact_method, country, city,
        preferred_date, location, estimated_budget, requirements_json,
        attachment_name, attachment_mime, attachment_size, attachment_data,
        created_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, 'New Enquiry',
        $5, $6, $7, $8, $9, $10, $11,
        $12, $13, $14, $15,
        $16, $17, $18, $19,
        $20, $21
      ) RETURNING ${SELECT_COLUMNS}`,
      [
        id,
        bookingReference,
        input.submissionToken || null,
        input.service,
        input.fullName,
        input.email,
        input.phone,
        input.companyOrganisation,
        input.preferredContactMethod,
        input.country,
        input.city,
        input.preferredDate,
        input.location,
        input.estimatedBudget,
        JSON.stringify(input.requirements),
        input.attachment?.fileName ?? null,
        input.attachment?.mimeType ?? null,
        input.attachment?.sizeBytes ?? null,
        input.attachment?.base64Data ?? null,
        nowIso,
        nowIso,
      ]
    );

    return { booking: mapRowToBooking(insertRes.rows[0]), duplicate: false };
  }

  // SQLite path
  const db = await getSqliteDb();

  if (input.submissionToken) {
    const existing = db
      .prepare(
        `SELECT ${SELECT_COLUMNS} FROM bookings WHERE submission_token = ? LIMIT 1`
      )
      .get(input.submissionToken) as RawRow | undefined;
    if (existing) {
      return { booking: mapRowToBooking(existing), duplicate: true };
    }
  }

  const recentDup = db
    .prepare(
      `SELECT ${SELECT_COLUMNS} FROM bookings
       WHERE LOWER(email) = ? AND service = ? AND preferred_date = ? AND created_at >= ?
       ORDER BY created_at DESC LIMIT 1`
    )
    .get(
      normalizedEmail,
      input.service,
      input.preferredDate,
      tenMinutesAgoIso
    ) as RawRow | undefined;
  if (recentDup) {
    return { booking: mapRowToBooking(recentDup), duplicate: true };
  }

  const id = crypto.randomUUID();
  const bookingReference = generateBookingReference();

  db.prepare(
    `INSERT INTO bookings (
      id, booking_reference, submission_token, service, status,
      full_name, email, phone, company_organisation, preferred_contact_method, country, city,
      preferred_date, location, estimated_budget, requirements_json,
      attachment_name, attachment_mime, attachment_size, attachment_data,
      created_at, updated_at
    ) VALUES (
      ?, ?, ?, ?, 'New Enquiry',
      ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?,
      ?, ?, ?, ?,
      ?, ?
    )`
  ).run(
    id,
    bookingReference,
    input.submissionToken || null,
    input.service,
    input.fullName,
    input.email,
    input.phone,
    input.companyOrganisation,
    input.preferredContactMethod,
    input.country,
    input.city,
    input.preferredDate,
    input.location,
    input.estimatedBudget,
    JSON.stringify(input.requirements),
    input.attachment?.fileName ?? null,
    input.attachment?.mimeType ?? null,
    input.attachment?.sizeBytes ?? null,
    input.attachment?.base64Data ?? null,
    nowIso,
    nowIso
  );

  const created = db
    .prepare(`SELECT ${SELECT_COLUMNS} FROM bookings WHERE id = ?`)
    .get(id) as RawRow;

  return { booking: mapRowToBooking(created), duplicate: false };
}

export async function updateBookingEmailStatus(
  id: string,
  status: { customerEmailSent: boolean; adminEmailSent: boolean }
): Promise<void> {
  if (isPostgresConfigured()) {
    const pool = await getPgPool();
    await pool.query(
      `UPDATE bookings SET customer_email_sent = $1, admin_email_sent = $2 WHERE id = $3`,
      [status.customerEmailSent, status.adminEmailSent, id]
    );
    return;
  }

  const db = await getSqliteDb();
  db.prepare(
    `UPDATE bookings SET customer_email_sent = ?, admin_email_sent = ? WHERE id = ?`
  ).run(status.customerEmailSent ? 1 : 0, status.adminEmailSent ? 1 : 0, id);
}

export async function listBookings(
  filters: ListBookingsFilter = {}
): Promise<BookingRecord[]> {
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (isPostgresConfigured()) {
    const pool = await getPgPool();
    let idx = 1;

    if (filters.search && filters.search.trim()) {
      const q = `%${filters.search.trim().toLowerCase()}%`;
      conditions.push(
        `(LOWER(full_name) LIKE $${idx} OR LOWER(booking_reference) LIKE $${idx} OR LOWER(email) LIKE $${idx})`
      );
      params.push(q);
      idx += 1;
    }
    if (filters.service && filters.service !== "all") {
      conditions.push(`service = $${idx}`);
      params.push(filters.service);
      idx += 1;
    }
    if (filters.status && filters.status !== "all") {
      conditions.push(`status = $${idx}`);
      params.push(filters.status);
      idx += 1;
    }
    if (filters.dateFrom) {
      conditions.push(`created_at >= $${idx}`);
      params.push(`${filters.dateFrom}T00:00:00.000Z`);
      idx += 1;
    }
    if (filters.dateTo) {
      conditions.push(`created_at <= $${idx}`);
      params.push(`${filters.dateTo}T23:59:59.999Z`);
      idx += 1;
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const res = await pool.query<RawRow>(
      `SELECT ${SELECT_COLUMNS} FROM bookings ${whereClause} ORDER BY created_at DESC LIMIT 500`,
      params
    );
    return res.rows.map(mapRowToBooking);
  }

  const db = await getSqliteDb();
  if (filters.search && filters.search.trim()) {
    const q = `%${filters.search.trim().toLowerCase()}%`;
    conditions.push(
      `(LOWER(full_name) LIKE ? OR LOWER(booking_reference) LIKE ? OR LOWER(email) LIKE ?)`
    );
    params.push(q, q, q);
  }
  if (filters.service && filters.service !== "all") {
    conditions.push(`service = ?`);
    params.push(filters.service);
  }
  if (filters.status && filters.status !== "all") {
    conditions.push(`status = ?`);
    params.push(filters.status);
  }
  if (filters.dateFrom) {
    conditions.push(`created_at >= ?`);
    params.push(`${filters.dateFrom}T00:00:00.000Z`);
  }
  if (filters.dateTo) {
    conditions.push(`created_at <= ?`);
    params.push(`${filters.dateTo}T23:59:59.999Z`);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const rows = db
    .prepare(
      `SELECT ${SELECT_COLUMNS} FROM bookings ${whereClause} ORDER BY created_at DESC LIMIT 500`
    )
    .all(...params) as RawRow[];

  return rows.map(mapRowToBooking);
}

export async function getBookingById(id: string): Promise<BookingRecord | null> {
  if (isPostgresConfigured()) {
    const pool = await getPgPool();
    const res = await pool.query<RawRow>(
      `SELECT ${SELECT_COLUMNS} FROM bookings WHERE id = $1 LIMIT 1`,
      [id]
    );
    return res.rows[0] ? mapRowToBooking(res.rows[0]) : null;
  }

  const db = await getSqliteDb();
  const row = db
    .prepare(`SELECT ${SELECT_COLUMNS} FROM bookings WHERE id = ? LIMIT 1`)
    .get(id) as RawRow | undefined;
  return row ? mapRowToBooking(row) : null;
}

export async function getBookingAttachment(id: string): Promise<{
  fileName: string;
  mimeType: string;
  buffer: Buffer;
} | null> {
  interface AttachmentRow {
    attachment_name: string | null;
    attachment_mime: string | null;
    attachment_data: string | null;
  }

  let row: AttachmentRow | undefined;
  if (isPostgresConfigured()) {
    const pool = await getPgPool();
    const res = await pool.query<AttachmentRow>(
      `SELECT attachment_name, attachment_mime, attachment_data FROM bookings WHERE id = $1 LIMIT 1`,
      [id]
    );
    row = res.rows[0];
  } else {
    const db = await getSqliteDb();
    row = db
      .prepare(
        `SELECT attachment_name, attachment_mime, attachment_data FROM bookings WHERE id = ? LIMIT 1`
      )
      .get(id) as AttachmentRow | undefined;
  }

  if (!row || !row.attachment_name || !row.attachment_data) {
    return null;
  }

  return {
    fileName: row.attachment_name,
    mimeType: row.attachment_mime || "application/octet-stream",
    buffer: Buffer.from(row.attachment_data, "base64"),
  };
}

export async function updateBooking(
  id: string,
  patch: BookingAdminUpdatePayload
): Promise<BookingRecord | null> {
  const columnMap: Record<keyof BookingAdminUpdatePayload, string> = {
    status: "status",
    fullName: "full_name",
    email: "email",
    phone: "phone",
    companyOrganisation: "company_organisation",
    preferredContactMethod: "preferred_contact_method",
    country: "country",
    city: "city",
    preferredDate: "preferred_date",
    location: "location",
    estimatedBudget: "estimated_budget",
    assignedTeamMember: "assigned_team_member",
    consultationDate: "consultation_date",
    quotedAmount: "quoted_amount",
    quotationNotes: "quotation_notes",
    internalNotes: "internal_notes",
    lastContactDate: "last_contact_date",
  };

  const entries = (
    Object.entries(patch) as [keyof BookingAdminUpdatePayload, string | undefined][]
  ).filter(([key, value]) => key in columnMap && value !== undefined);

  if (entries.length === 0) {
    return getBookingById(id);
  }

  const nowIso = new Date().toISOString();

  if (isPostgresConfigured()) {
    const pool = await getPgPool();
    const sets: string[] = [];
    const params: unknown[] = [];
    let idx = 1;

    for (const [key, value] of entries) {
      sets.push(`${columnMap[key]} = $${idx}`);
      params.push(value);
      idx += 1;
    }
    sets.push(`updated_at = $${idx}`);
    params.push(nowIso);
    idx += 1;
    params.push(id);

    const res = await pool.query<RawRow>(
      `UPDATE bookings SET ${sets.join(", ")} WHERE id = $${idx} RETURNING ${SELECT_COLUMNS}`,
      params
    );
    return res.rows[0] ? mapRowToBooking(res.rows[0]) : null;
  }

  const db = await getSqliteDb();
  const sets = entries.map(([key]) => `${columnMap[key]} = ?`);
  const params: unknown[] = entries.map(([, value]) => value);
  sets.push("updated_at = ?");
  params.push(nowIso, id);

  const info = db
    .prepare(`UPDATE bookings SET ${sets.join(", ")} WHERE id = ?`)
    .run(...params);

  if (info.changes === 0) return null;
  return getBookingById(id);
}

export async function deleteBooking(id: string): Promise<boolean> {
  if (isPostgresConfigured()) {
    const pool = await getPgPool();
    const res = await pool.query(`DELETE FROM bookings WHERE id = $1`, [id]);
    return (res.rowCount ?? 0) > 0;
  }

  const db = await getSqliteDb();
  const info = db.prepare(`DELETE FROM bookings WHERE id = ?`).run(id);
  return info.changes > 0;
}

export async function getBookingStats(): Promise<BookingStats> {
  const bookings = await listBookings();
  let newEnquiries = 0;
  let inProgressPipeline = 0;
  let confirmedOrCompleted = 0;

  for (const b of bookings) {
    if (b.status === "New Enquiry") {
      newEnquiries += 1;
    } else if (
      b.status === "Under Review" ||
      b.status === "Consultation Required" ||
      b.status === "Quotation Preparation" ||
      b.status === "Quotation Sent" ||
      b.status === "Awaiting Client Approval" ||
      b.status === "Approved"
    ) {
      inProgressPipeline += 1;
    } else if (
      b.status === "Confirmed" ||
      b.status === "In Progress" ||
      b.status === "Completed"
    ) {
      confirmedOrCompleted += 1;
    }
  }

  return {
    total: bookings.length,
    newEnquiries,
    inProgressPipeline,
    confirmedOrCompleted,
  };
}
