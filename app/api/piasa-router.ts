import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import {
  staffMembers, tickets, ticketComments, ticketTimeline,
  tasks, taskComments, products, notifications,
  activityLog, calendarEvents, announcements, departments,
} from "../db/schema";
import { eq, desc, and, count, gte, lte } from "drizzle-orm";

function hashPassword(p: string): string {
  return "sha256:" + p.split("").reverse().join("") + ":piasa";
}
function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}
function generateRef(): string {
  return `PIASA-${Date.now().toString(36).toUpperCase()}`;
}

async function logActivity(action: string, entityType: string, entityId: number | null, performedBy: number | null, performedByName: string | null, details?: string) {
  const db = getDb();
  await db.insert(activityLog).values({ action, entityType, entityId, performedBy, performedByName, details: details || null });
}

async function createNotification(recipientId: number, title: string, message: string, type: string, entityId?: number, entityType?: string) {
  const db = getDb();
  await db.insert(notifications).values({
    recipientId, title, message, type: type as any,
    entityId: entityId || null, entityType: entityType || null,
  });
}

// ── SEED DATA ──────────────────────────────────────────────────────
const STAFF_SEED = [
  { u: "joachim.moobi", p: "director2024", n: "Joachim Moobi", r: "Director", d: "Executive", e: "joachim@piasa.org.za", ph: "+27 11 234 5671", pho: "/team-joachim.jpg", vip: "executive" as const },
  { u: "thabo.masenya", p: "ceo2024", n: "Thabo Baby Masenya", r: "Chief Executive Officer", d: "Executive", e: "thabo@piasa.org.za", ph: "+27 11 234 5672", pho: "/team-thabo.jpg", vip: "executive" as const },
  { u: "mokoto.monnye", p: "cfo2024", n: "Mokoto Prince Monnye", r: "Chief Financial Officer", d: "Finance", e: "mokoto@piasa.org.za", ph: "+27 11 234 5673", pho: "/team-mokoto.jpg", vip: "executive" as const },
  { u: "tumelo.morosi", p: "cio2024", n: "Tumelo Morosi", r: "Chief Information Officer", d: "Technology", e: "tumelo@piasa.org.za", ph: "+27 11 234 5674", pho: "/team-tumelo.jpg", vip: "manager" as const },
  { u: "linda.kuna", p: "admin2024", n: "Linda Kuna", r: "Head of Administration", d: "Administration", e: "linda@piasa.org.za", ph: "+27 11 234 5675", pho: "/team-linda.jpg", vip: "manager" as const },
  { u: "samuel.mabitsela", p: "inspector2024", n: "Samuel Mpho Mabitsela", r: "Chief Inspector", d: "Field Operations", e: "samuel@piasa.org.za", ph: "+27 11 234 5676", pho: "/team-samuel.jpg", vip: "staff" as const },
  { u: "william.mathaba", p: "compliance2024", n: "William Mathaba", r: "Compliance Officer", d: "Compliance", e: "william@piasa.org.za", ph: "+27 11 234 5677", pho: "/team-william.jpg", vip: "staff" as const },
  { u: "tshepo.maake", p: "marketing2024", n: "Tshepo Maake", r: "Marketing Team", d: "Marketing", e: "tshepo@piasa.org.za", ph: "+27 11 234 5678", pho: "/team-tshepo.jpg", vip: "staff" as const },
];

const DEPT_SEED = [
  { name: "Executive", code: "EXEC", desc: "Executive leadership" },
  { name: "Finance", code: "FIN", desc: "Financial management" },
  { name: "Technology", code: "TECH", desc: "IT and systems" },
  { name: "Administration", code: "ADMIN", desc: "Admin operations" },
  { name: "Field Operations", code: "FIELD", desc: "Field inspections" },
  { name: "Compliance", code: "COMP", desc: "Legal compliance" },
  { name: "Marketing", code: "MKT", desc: "Marketing and PR" },
];

async function ensureSeed() {
  const db = getDb();
  const [existing] = await db.select({ count: count() }).from(staffMembers);
  if (existing.count > 0) return;

  for (const d of DEPT_SEED) {
    await db.insert(departments).values(d).catch(() => {});
  }
  for (const s of STAFF_SEED) {
    await db.insert(staffMembers).values({
      username: s.u, passwordHash: hashPassword(s.p), name: s.n, role: s.r,
      department: s.d, email: s.e, phone: s.ph, photoUrl: s.pho,
      vipTier: s.vip, isActive: "active",
    });
  }
}

export const piasaRouter = createRouter({
  // ── Auth ──────────────────────────────────────────────────────────
  staffLogin: publicQuery
    .input(z.object({ username: z.string().min(1), password: z.string().min(1) }))
    .mutation(async ({ input }) => {
      await ensureSeed();
      const db = getDb();
      const staff = await db.select().from(staffMembers).where(eq(staffMembers.username, input.username)).limit(1);
      if (!staff.length) throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid credentials" });
      if (staff[0].isActive !== "active") throw new TRPCError({ code: "FORBIDDEN", message: "Account is not active" });
      if (!verifyPassword(input.password, staff[0].passwordHash)) throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid credentials" });
      const { passwordHash, ...rest } = staff[0];
      await db.update(staffMembers).set({ lastLoginAt: new Date() }).where(eq(staffMembers.id, staff[0].id));
      return rest;
    }),

  listStaff: publicQuery.query(async () => {
    await ensureSeed();
    const db = getDb();
    return db.select({
      id: staffMembers.id, username: staffMembers.username, name: staffMembers.name,
      role: staffMembers.role, department: staffMembers.department, email: staffMembers.email,
      phone: staffMembers.phone, photoUrl: staffMembers.photoUrl, vipTier: staffMembers.vipTier,
      isActive: staffMembers.isActive, lastLoginAt: staffMembers.lastLoginAt, createdAt: staffMembers.createdAt,
    }).from(staffMembers);
  }),

  // ── Departments ───────────────────────────────────────────────────
  listDepartments: publicQuery.query(async () => {
    await ensureSeed();
    const db = getDb();
    return db.select().from(departments);
  }),

  // ── Tickets ───────────────────────────────────────────────────────
  createTicket: publicQuery
    .input(z.object({
      productName: z.string().min(1), brand: z.string().optional(),
      category: z.string().optional(), storeName: z.string().optional(),
      location: z.string().min(1), description: z.string().min(1),
      contactName: z.string().optional(), contactEmail: z.string().optional(),
      contactPhone: z.string().optional(), source: z.enum(["public_report", "inspector", "hotline", "email", "whatsapp", "internal"]).default("public_report"),
      priority: z.enum(["critical", "high", "medium", "low"]).default("medium"),
    }))
    .mutation(async ({ input }) => {
      await ensureSeed();
      const db = getDb();
      const ref = generateRef();
      const result = await db.insert(tickets).values({
        reference: ref, source: input.source, productName: input.productName,
        brand: input.brand || null, category: input.category || null,
        storeName: input.storeName || null, location: input.location,
        description: input.description, contactName: input.contactName || null,
        contactEmail: input.contactEmail || null, contactPhone: input.contactPhone || null,
        priority: input.priority, status: "new",
      });
      const id = Number(result[0].insertId);
      await logActivity("TICKET_CREATED", "ticket", id, null, null, `Ref: ${ref}`);
      return { id, reference: ref };
    }),

  listTickets: publicQuery
    .input(z.object({ status: z.string().optional(), assignedTo: z.number().optional(), priority: z.string().optional(), limit: z.number().default(50) }).optional())
    .query(async ({ input }) => {
      await ensureSeed();
      const db = getDb();
      const conds = [];
      if (input?.status) conds.push(eq(tickets.status, input.status as any));
      if (input?.assignedTo) conds.push(eq(tickets.assignedTo, input.assignedTo));
      if (input?.priority) conds.push(eq(tickets.priority, input.priority as any));
      const query = db.select().from(tickets).orderBy(desc(tickets.createdAt)).limit(input?.limit || 50);
      return conds.length > 0 ? query.where(and(...conds)) : query;
    }),

  getTicket: publicQuery.input(z.object({ id: z.number() })).query(async ({ input }) => {
    const db = getDb();
    const ticket = await db.select().from(tickets).where(eq(tickets.id, input.id)).limit(1);
    if (!ticket.length) return null;
    const comments = await db.select().from(ticketComments).where(eq(ticketComments.ticketId, input.id)).orderBy(desc(ticketComments.createdAt));
    const timeline = await db.select().from(ticketTimeline).where(eq(ticketTimeline.ticketId, input.id)).orderBy(desc(ticketTimeline.createdAt));
    let assignedToName = null;
    if (ticket[0].assignedTo) {
      const s = await db.select({ name: staffMembers.name }).from(staffMembers).where(eq(staffMembers.id, ticket[0].assignedTo)).limit(1);
      if (s.length) assignedToName = s[0].name;
    }
    return { ...ticket[0], comments, timeline, assignedToName };
  }),

  assignTicket: publicQuery
    .input(z.object({ ticketId: z.number(), assignedTo: z.number(), assignedBy: z.number(), assignedByName: z.string() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.update(tickets).set({ assignedTo: input.assignedTo, assignedBy: input.assignedBy, assignedAt: new Date(), status: "assigned" }).where(eq(tickets.id, input.ticketId));
      await logActivity("ASSIGNED", "ticket", input.ticketId, input.assignedBy, input.assignedByName);
      await createNotification(input.assignedTo, "New Ticket Assigned", `Ticket #${input.ticketId} assigned to you`, "ticket_assigned", input.ticketId, "ticket");
      return { success: true };
    }),

  updateTicketStatus: publicQuery
    .input(z.object({ ticketId: z.number(), status: z.enum(["new", "triaging", "assigned", "in_progress", "escalated", "pending_review", "resolved", "closed", "rejected"]), performedBy: z.number(), performedByName: z.string(), details: z.string().optional() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const current = await db.select({ status: tickets.status }).from(tickets).where(eq(tickets.id, input.ticketId)).limit(1);
      const oldStatus = current[0]?.status;
      const updates: any = { status: input.status };
      if (input.status === "resolved") updates.resolvedAt = new Date();
      if (input.status === "closed") updates.closedAt = new Date();
      await db.update(tickets).set(updates).where(eq(tickets.id, input.ticketId));
      await logActivity("STATUS_CHANGED", "ticket", input.ticketId, input.performedBy, input.performedByName, `${oldStatus} → ${input.status}`);
      return { success: true };
    }),

  escalateTicket: publicQuery
    .input(z.object({ ticketId: z.number(), escalatedBy: z.number(), escalatedByName: z.string() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.update(tickets).set({ isVipEscalated: "yes", escalatedBy: input.escalatedBy, escalatedAt: new Date(), priority: "critical", status: "escalated" }).where(eq(tickets.id, input.ticketId));
      await logActivity("VIP_ESCALATED", "ticket", input.ticketId, input.escalatedBy, input.escalatedByName);
      const execs = await db.select({ id: staffMembers.id }).from(staffMembers).where(eq(staffMembers.vipTier, "executive"));
      for (const e of execs) await createNotification(e.id, "VIP ESCALATION", `Ticket #${input.ticketId} escalated`, "ticket_escalated", input.ticketId, "ticket");
      return { success: true };
    }),

  addTicketComment: publicQuery
    .input(z.object({ ticketId: z.number(), authorId: z.number(), authorName: z.string(), authorRole: z.string().optional(), comment: z.string().min(1) }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.insert(ticketComments).values({
        ticketId: input.ticketId, authorId: input.authorId,
        authorName: input.authorName, authorRole: input.authorRole || null, comment: input.comment,
      });
      return { success: true };
    }),

  // ── Tasks ─────────────────────────────────────────────────────────
  createTask: publicQuery
    .input(z.object({
      title: z.string().min(1), description: z.string().optional(),
      priority: z.enum(["low", "medium", "high", "critical"]).default("medium"),
      assignedTo: z.number().optional(), assignedBy: z.number(),
      dueDate: z.string().optional(), tags: z.array(z.string()).optional(),
    }))
    .mutation(async ({ input }) => {
      await ensureSeed();
      const db = getDb();
      const result = await db.insert(tasks).values({
        title: input.title, description: input.description || null,
        priority: input.priority, assignedTo: input.assignedTo || null,
        assignedBy: input.assignedBy, dueDate: input.dueDate ? new Date(input.dueDate) : null,
        tags: input.tags || null, status: "not_started",
      });
      const id = Number(result[0].insertId);
      if (input.assignedTo) await createNotification(input.assignedTo, "New Task", `Task "${input.title}" assigned to you`, "task_assigned", id, "task");
      await logActivity("TASK_CREATED", "task", id, input.assignedBy, null);
      return { id };
    }),

  listTasks: publicQuery
    .input(z.object({ status: z.string().optional(), assignedTo: z.number().optional(), limit: z.number().default(50) }).optional())
    .query(async ({ input }) => {
      await ensureSeed();
      const db = getDb();
      const conds = [];
      if (input?.status) conds.push(eq(tasks.status, input.status as any));
      if (input?.assignedTo) conds.push(eq(tasks.assignedTo, input.assignedTo));
      const query = db.select().from(tasks).orderBy(desc(tasks.createdAt)).limit(input?.limit || 50);
      return conds.length > 0 ? query.where(and(...conds)) : query;
    }),

  updateTaskStatus: publicQuery
    .input(z.object({ id: z.number(), status: z.enum(["not_started", "in_progress", "pending_review", "completed", "cancelled"]), progress: z.number().optional(), performedBy: z.number(), performedByName: z.string() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const updates: any = { status: input.status };
      if (input.progress !== undefined) updates.progress = input.progress;
      if (input.status === "completed") { updates.progress = 100; updates.completedAt = new Date(); }
      if (input.status === "in_progress" && !updates.startedAt) updates.startedAt = new Date();
      await db.update(tasks).set(updates).where(eq(tasks.id, input.id));
      await logActivity("TASK_STATUS_CHANGED", "task", input.id, input.performedBy, input.performedByName, input.status);
      return { success: true };
    }),

  addTaskComment: publicQuery
    .input(z.object({ taskId: z.number(), authorId: z.number(), authorName: z.string(), comment: z.string().min(1) }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.insert(taskComments).values({ taskId: input.taskId, authorId: input.authorId, authorName: input.authorName, comment: input.comment });
      return { success: true };
    }),

  // ── Products ──────────────────────────────────────────────────────
  verifyProduct: publicQuery.input(z.object({ barcode: z.string() })).query(async ({ input }) => {
    await ensureSeed();
    const db = getDb();
    const p = await db.select().from(products).where(eq(products.barcode, input.barcode)).limit(1);
    return p[0] || null;
  }),

  verifyByCode: publicQuery.input(z.object({ code: z.string() })).query(async ({ input }) => {
    await ensureSeed();
    const db = getDb();
    const p = await db.select().from(products).where(eq(products.verificationCode, input.code)).limit(1);
    return p[0] || null;
  }),

  // ── Calendar ──────────────────────────────────────────────────────
  createEvent: publicQuery
    .input(z.object({
      title: z.string().min(1), description: z.string().optional(),
      eventType: z.enum(["meeting", "deadline", "reminder", "leave", "event"]).default("event"),
      startTime: z.string(), endTime: z.string().optional(),
      allDay: z.boolean().default(false), createdBy: z.number(),
      createdByName: z.string(), attendees: z.array(z.number()).optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(calendarEvents).values({
        title: input.title, description: input.description || null,
        eventType: input.eventType, startTime: new Date(input.startTime),
        endTime: input.endTime ? new Date(input.endTime) : null,
        allDay: input.allDay ? "yes" : "no", createdBy: input.createdBy,
        createdByName: input.createdByName, attendees: input.attendees || null,
      });
      return { id: Number(result[0].insertId) };
    }),

  listEvents: publicQuery
    .input(z.object({ startDate: z.string().optional(), endDate: z.string().optional() }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const query = db.select().from(calendarEvents).orderBy(calendarEvents.startTime).limit(100);
      if (input?.startDate && input?.endDate) {
        return query.where(and(
          gte(calendarEvents.startTime, new Date(input.startDate)),
          lte(calendarEvents.startTime, new Date(input.endDate))
        ));
      }
      return query;
    }),

  // ── Announcements ─────────────────────────────────────────────────
  listAnnouncements: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(announcements).where(eq(announcements.isActive, "yes")).orderBy(desc(announcements.createdAt)).limit(10);
  }),

  // ── Notifications ─────────────────────────────────────────────────
  getNotifications: publicQuery.input(z.object({ recipientId: z.number() })).query(async ({ input }) => {
    const db = getDb();
    return db.select().from(notifications).where(eq(notifications.recipientId, input.recipientId)).orderBy(desc(notifications.createdAt)).limit(20);
  }),

  markNotificationRead: publicQuery.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
    const db = getDb();
    await db.update(notifications).set({ isRead: "yes" as any }).where(eq(notifications.id, input.id));
    return { success: true };
  }),

  // ── Activity Log ──────────────────────────────────────────────────
  getActivityLog: publicQuery
    .input(z.object({ limit: z.number().default(20), entityType: z.string().optional() }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const query = db.select().from(activityLog).orderBy(desc(activityLog.createdAt)).limit(input?.limit || 20);
      if (input?.entityType) return query.where(eq(activityLog.entityType, input.entityType));
      return query;
    }),

  // ── Stats ─────────────────────────────────────────────────────────
  getStats: publicQuery.query(async () => {
    await ensureSeed();
    const db = getDb();

    const [ticketCount] = await db.select({ count: count() }).from(tickets);
    const [newTickets] = await db.select({ count: count() }).from(tickets).where(eq(tickets.status, "new"));
    const [assignedTickets] = await db.select({ count: count() }).from(tickets).where(eq(tickets.status, "assigned"));
    const [inProgressTickets] = await db.select({ count: count() }).from(tickets).where(eq(tickets.status, "in_progress"));
    const [escalatedTickets] = await db.select({ count: count() }).from(tickets).where(eq(tickets.isVipEscalated, "yes"));
    const [resolvedTickets] = await db.select({ count: count() }).from(tickets).where(eq(tickets.status, "resolved"));

    const [taskCount] = await db.select({ count: count() }).from(tasks);
    const [openTasks] = await db.select({ count: count() }).from(tasks).where(and(eq(tasks.status, "not_started")));
    const [completedTasks] = await db.select({ count: count() }).from(tasks).where(eq(tasks.status, "completed"));
    const [inProgressTasks] = await db.select({ count: count() }).from(tasks).where(eq(tasks.status, "in_progress"));

    const [staffCount] = await db.select({ count: count() }).from(staffMembers).where(eq(staffMembers.isActive, "active"));
    const [deptCount] = await db.select({ count: count() }).from(departments);

    const recentTickets = await db.select().from(tickets).orderBy(desc(tickets.createdAt)).limit(10);
    const recentTasks = await db.select().from(tasks).orderBy(desc(tasks.createdAt)).limit(10);
    const recentActivity = await db.select().from(activityLog).orderBy(desc(activityLog.createdAt)).limit(15);

    return {
      tickets: { total: ticketCount.count, new: newTickets.count, assigned: assignedTickets.count, inProgress: inProgressTickets.count, escalated: escalatedTickets.count, resolved: resolvedTickets.count },
      tasks: { total: taskCount.count, open: openTasks.count, completed: completedTasks.count, inProgress: inProgressTasks.count },
      staff: staffCount.count, departments: deptCount.count,
      recentTickets, recentTasks, recentActivity,
    };
  }),
});
