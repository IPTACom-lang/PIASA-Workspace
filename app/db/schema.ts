import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  bigint,
  json,
  int,
} from "drizzle-orm/mysql-core";

// ── Auth Users (Kimi OAuth) ────────────────────────────────────────
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;

// ── Departments ────────────────────────────────────────────────────
export const departments = mysqlTable("departments", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  code: varchar("code", { length: 50 }).notNull().unique(),
  description: text("description"),
  managerId: bigint("manager_id", { mode: "number", unsigned: true }),
  isActive: mysqlEnum("is_active", ["active", "inactive"]).default("active").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Department = typeof departments.$inferSelect;

// ── Staff Members ───────────────────────────────────────────────────
export const staffMembers = mysqlTable("staff_members", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 100 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 50 }),
  photoUrl: text("photo_url"),
  role: varchar("role", { length: 255 }).notNull(),
  departmentId: bigint("department_id", { mode: "number", unsigned: true }),
  department: varchar("department_name", { length: 255 }),
  vipTier: mysqlEnum("vip_tier", ["executive", "manager", "staff"]).default("staff").notNull(),
  isActive: mysqlEnum("is_active", ["active", "suspended", "inactive"]).default("active").notNull(),
  lastLoginAt: timestamp("last_login_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type StaffMember = typeof staffMembers.$inferSelect;

// ── Tasks ──────────────────────────────────────────────────────────
export const tasks = mysqlTable("tasks", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  status: mysqlEnum("status", ["not_started", "in_progress", "pending_review", "completed", "cancelled"])
    .default("not_started").notNull(),
  priority: mysqlEnum("priority", ["low", "medium", "high", "critical"]).default("medium").notNull(),
  assignedTo: bigint("assigned_to", { mode: "number", unsigned: true }),
  assignedBy: bigint("assigned_by", { mode: "number", unsigned: true }),
  departmentId: bigint("department_id", { mode: "number", unsigned: true }),
  dueDate: timestamp("due_date"),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  progress: int("progress").default(0),
  tags: json("tags").$type<string[]>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Task = typeof tasks.$inferSelect;

// ── Task Comments ──────────────────────────────────────────────────
export const taskComments = mysqlTable("task_comments", {
  id: serial("id").primaryKey(),
  taskId: bigint("task_id", { mode: "number", unsigned: true }).notNull(),
  authorId: bigint("author_id", { mode: "number", unsigned: true }).notNull(),
  authorName: varchar("author_name", { length: 255 }).notNull(),
  comment: text("comment").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── Tickets ────────────────────────────────────────────────────────
export const tickets = mysqlTable("tickets", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 50 }).notNull().unique(),
  source: mysqlEnum("source", ["public_report", "inspector", "hotline", "email", "whatsapp", "internal"])
    .default("public_report").notNull(),
  category: varchar("category", { length: 100 }),
  productName: varchar("product_name", { length: 255 }).notNull(),
  brand: varchar("brand", { length: 255 }),
  location: varchar("location", { length: 255 }),
  storeName: varchar("store_name", { length: 255 }),
  description: text("description"),
  status: mysqlEnum("status", [
    "new", "triaging", "assigned", "in_progress", "escalated",
    "pending_review", "resolved", "closed", "rejected",
  ]).default("new").notNull(),
  priority: mysqlEnum("priority", ["critical", "high", "medium", "low"]).default("medium").notNull(),
  isVipEscalated: mysqlEnum("is_vip_escalated", ["yes", "no"]).default("no").notNull(),
  escalatedBy: bigint("escalated_by", { mode: "number", unsigned: true }),
  escalatedAt: timestamp("escalated_at"),
  assignedTo: bigint("assigned_to", { mode: "number", unsigned: true }),
  assignedBy: bigint("assigned_by", { mode: "number", unsigned: true }),
  assignedAt: timestamp("assigned_at"),
  contactName: varchar("contact_name", { length: 255 }),
  contactEmail: varchar("contact_email", { length: 320 }),
  contactPhone: varchar("contact_phone", { length: 50 }),
  photoUrls: json("photo_urls").$type<string[]>(),
  resolvedAt: timestamp("resolved_at"),
  closedAt: timestamp("closed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Ticket = typeof tickets.$inferSelect;

// ── Ticket Comments ────────────────────────────────────────────────
export const ticketComments = mysqlTable("ticket_comments", {
  id: serial("id").primaryKey(),
  ticketId: bigint("ticket_id", { mode: "number", unsigned: true }).notNull(),
  authorId: bigint("author_id", { mode: "number", unsigned: true }).notNull(),
  authorName: varchar("author_name", { length: 255 }).notNull(),
  authorRole: varchar("author_role", { length: 255 }),
  comment: text("comment").notNull(),
  isInternal: mysqlEnum("is_internal", ["yes", "no"]).default("yes").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── Ticket Timeline ────────────────────────────────────────────────
export const ticketTimeline = mysqlTable("ticket_timeline", {
  id: serial("id").primaryKey(),
  ticketId: bigint("ticket_id", { mode: "number", unsigned: true }).notNull(),
  action: varchar("action", { length: 100 }).notNull(),
  fromValue: varchar("from_value", { length: 255 }),
  toValue: varchar("to_value", { length: 255 }),
  performedBy: bigint("performed_by", { mode: "number", unsigned: true }),
  performedByName: varchar("performed_by_name", { length: 255 }),
  details: text("details"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── Products ───────────────────────────────────────────────────────
export const products = mysqlTable("products", {
  id: serial("id").primaryKey(),
  barcode: varchar("barcode", { length: 100 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  brand: varchar("brand", { length: 255 }),
  category: varchar("category", { length: 100 }),
  status: mysqlEnum("status", ["authentic", "counterfeit", "unknown"]).default("unknown").notNull(),
  manufactureDate: varchar("manufacture_date", { length: 50 }),
  batchNumber: varchar("batch_number", { length: 100 }),
  verificationCode: varchar("verification_code", { length: 100 }).unique(),
  verificationNotes: text("verification_notes"),
  supplyChain: json("supply_chain").$type<{ step: string; location: string; date: string }[]>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Product = typeof products.$inferSelect;

// ── Calendar Events ────────────────────────────────────────────────
export const calendarEvents = mysqlTable("calendar_events", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  eventType: mysqlEnum("event_type", ["meeting", "deadline", "reminder", "leave", "event"]).default("event").notNull(),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time"),
  allDay: mysqlEnum("all_day", ["yes", "no"]).default("no").notNull(),
  createdBy: bigint("created_by", { mode: "number", unsigned: true }).notNull(),
  createdByName: varchar("created_by_name", { length: 255 }),
  attendees: json("attendees").$type<number[]>(),
  departmentId: bigint("department_id", { mode: "number", unsigned: true }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type CalendarEvent = typeof calendarEvents.$inferSelect;

// ── Notifications ──────────────────────────────────────────────────
export const notifications = mysqlTable("notifications", {
  id: serial("id").primaryKey(),
  recipientId: bigint("recipient_id", { mode: "number", unsigned: true }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message"),
  type: mysqlEnum("type", ["ticket_assigned", "ticket_escalated", "ticket_resolved", "task_assigned", "task_due", "mention", "system", "alert"])
    .default("system").notNull(),
  isRead: mysqlEnum("is_read", ["yes", "no"]).default("no").notNull(),
  entityId: bigint("entity_id", { mode: "number", unsigned: true }),
  entityType: varchar("entity_type", { length: 50 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Notification = typeof notifications.$inferSelect;

// ── Activity Log ───────────────────────────────────────────────────
export const activityLog = mysqlTable("activity_log", {
  id: serial("id").primaryKey(),
  action: varchar("action", { length: 100 }).notNull(),
  entityType: varchar("entity_type", { length: 50 }).notNull(),
  entityId: bigint("entity_id", { mode: "number", unsigned: true }),
  performedBy: bigint("performed_by", { mode: "number", unsigned: true }),
  performedByName: varchar("performed_by_name", { length: 255 }),
  details: text("details"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── Announcements ──────────────────────────────────────────────────
export const announcements = mysqlTable("announcements", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  priority: mysqlEnum("priority", ["low", "medium", "high", "urgent"]).default("medium").notNull(),
  createdBy: bigint("created_by", { mode: "number", unsigned: true }).notNull(),
  createdByName: varchar("created_by_name", { length: 255 }),
  departmentId: bigint("department_id", { mode: "number", unsigned: true }),
  isActive: mysqlEnum("is_active", ["yes", "no"]).default("yes").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Announcement = typeof announcements.$inferSelect;
