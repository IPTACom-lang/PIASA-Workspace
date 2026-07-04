// ── Initial Data (seed) ────────────────────────────────────────────

export const INITIAL_STAFF = [
  { id: 1, username: "joachim.moobi", password: "director2024", name: "Joachim Moobi", role: "Director", department: "Executive", email: "joachim@piasa.org.za", phone: "+27 11 234 5671", photoUrl: "/team-joachim.jpg", vipTier: "executive", isActive: "active", joinDate: "2018-03-01", birthday: "March 15" },
  { id: 2, username: "thabo.masenya", password: "ceo2024", name: "Thabo Baby Masenya", role: "Chief Executive Officer", department: "Executive", email: "thabo@piasa.org.za", phone: "+27 11 234 5672", photoUrl: "/team-thabo.jpg", vipTier: "executive", isActive: "active", joinDate: "2019-01-15", birthday: "July 8" },
  { id: 3, username: "mokoto.monnye", password: "cio2024", name: "Mokoto Prince Monnye", role: "Chief Information Officer", department: "Technology", email: "mokoto@piasa.org.za", phone: "+27 11 234 5673", photoUrl: "/team-mokoto.jpg", vipTier: "executive", isActive: "active", joinDate: "2019-06-20", birthday: "November 22" },
  { id: 4, username: "tumelo.morosi", password: "cfo2024", name: "Tumelo Morosi", role: "Chief Financial Officer", department: "Finance", email: "tumelo@piasa.org.za", phone: "+27 11 234 5674", photoUrl: "/team-tumelo.jpg", vipTier: "executive", isActive: "active", joinDate: "2020-02-10", birthday: "September 5" },
  { id: 5, username: "linda.kuna", password: "admin2024", name: "Linda Kuna", role: "Head of Administration", department: "Administration", email: "linda@piasa.org.za", phone: "+27 11 234 5675", photoUrl: "/team-linda.jpg", vipTier: "manager", isActive: "active", joinDate: "2020-08-01", birthday: "April 18" },
  { id: 6, username: "samuel.mabitsela", password: "inspector2024", name: "Samuel Mpho Mabitsela", role: "Chief Inspector", department: "Field Operations", email: "samuel@piasa.org.za", phone: "+27 11 234 5676", photoUrl: "/team-samuel.jpg", vipTier: "staff", isActive: "active", joinDate: "2021-03-15", birthday: "June 30" },
  { id: 7, username: "william.mathaba", password: "compliance2024", name: "William Mathaba", role: "Compliance Officer", department: "Compliance", email: "william@piasa.org.za", phone: "+27 11 234 5677", photoUrl: "/team-william.jpg", vipTier: "staff", isActive: "active", joinDate: "2021-07-01", birthday: "October 12" },
  { id: 8, username: "tshepo.maake", password: "marketing2024", name: "Tshepo Maake", role: "Marketing Team", department: "Marketing", email: "tshepo@piasa.org.za", phone: "+27 11 234 5678", photoUrl: "/team-tshepo.jpg", vipTier: "staff", isActive: "active", joinDate: "2022-01-10", birthday: "February 25" },
];

export const INITIAL_DEPARTMENTS = [
  { id: 1, name: "Executive", code: "EXEC", description: "Executive leadership and strategic direction" },
  { id: 2, name: "Finance", code: "FIN", description: "Financial management and accounting" },
  { id: 3, name: "Technology", code: "TECH", description: "IT infrastructure, systems and cybersecurity" },
  { id: 4, name: "Administration", code: "ADMIN", description: "Office administration and HR operations" },
  { id: 5, name: "Field Operations", code: "FIELD", description: "Field inspections and enforcement" },
  { id: 6, name: "Compliance", code: "COMP", description: "Legal compliance and regulatory affairs" },
  { id: 7, name: "Marketing", code: "MKT", description: "Marketing, PR and community engagement" },
];

export const INITIAL_TICKETS = [
  { id: 1, reference: "INC-2024-125", productName: "Counterfeit Baby Formula 400g", brand: "Nestle", category: "Technical", storeName: "Mama's Spaza", location: "Mamelodi, Pretoria", description: "Found fake Nan Optipro formula at local spaza shop.", status: "escalated", priority: "critical", isVipEscalated: "yes", assignedTo: 1, createdAt: "2024-06-28T08:00:00Z" },
  { id: 2, reference: "INC-2024-124", productName: "Fake Nescafe Coffee 200g", brand: "Nestle", category: "Software", storeName: "Shop No. 12", location: "Sunnyside, Pretoria", description: "Counterfeit coffee with fake barcode detected.", status: "assigned", priority: "high", isVipEscalated: "no", assignedTo: 6, createdAt: "2024-06-28T10:30:00Z" },
  { id: 3, reference: "INC-2024-123", productName: "Counterfeit Cigarettes - Marlboro", brand: "Marlboro", category: "Hardware", storeName: "Street Vendor", location: "Bellville, Cape Town", description: "Large quantity of fake cigarettes seized.", status: "in_progress", priority: "high", isVipEscalated: "no", assignedTo: 6, createdAt: "2024-06-27T14:00:00Z" },
  { id: 4, reference: "INC-2024-122", productName: "Fake Bafana Bafana Jerseys", brand: "Nike", category: "Network", storeName: "Market Stall", location: "Marabastad, Pretoria", description: "Counterfeit jerseys confiscated during SARS raid.", status: "pending_review", priority: "medium", isVipEscalated: "no", assignedTo: 7, createdAt: "2024-06-26T09:00:00Z" },
  { id: 5, reference: "INC-2024-121", productName: "Counterfeit Alcohol (Whiskey)", brand: "Johnnie Walker", category: "HR", storeName: "Underground Factory", location: "Ogies, Mpumalanga", description: "Seven arrested for manufacturing fake alcohol.", status: "assigned", priority: "high", isVipEscalated: "no", assignedTo: 6, createdAt: "2024-06-27T16:00:00Z" },
  { id: 6, reference: "INC-2024-120", productName: "Fake Coca Cola Bottles", brand: "Coca Cola", category: "General", storeName: "Distribution Warehouse", location: "Johannesburg CBD", description: "Fake soft drinks being distributed to spaza shops.", status: "new", priority: "high", isVipEscalated: "no", assignedTo: null, createdAt: "2024-06-29T08:00:00Z" },
  { id: 7, reference: "INC-2024-119", productName: "Counterfeit Samsung Chargers", brand: "Samsung", category: "Technical", storeName: "Electronics Shop", location: "Durban, KZN", description: "Fake chargers posing fire hazard.", status: "triaging", priority: "medium", isVipEscalated: "no", assignedTo: null, createdAt: "2024-06-25T11:00:00Z" },
  { id: 8, reference: "INC-2024-118", productName: "Fake Dettol Antiseptic", brand: "Dettol", category: "Software", storeName: "Pharmacy", location: "Polokwane, Limpopo", description: "Counterfeit antiseptic with suspected diluted formula.", status: "escalated", priority: "critical", isVipEscalated: "yes", assignedTo: 2, createdAt: "2024-06-24T13:00:00Z" },
  { id: 9, reference: "INC-2024-117", productName: "Counterfeit Adidas Sneakers", brand: "Adidas", category: "Hardware", storeName: "Online Seller", location: "Cape Town, WC", description: "Fake sneakers at 70% discount online.", status: "resolved", priority: "low", isVipEscalated: "no", assignedTo: 7, createdAt: "2024-06-20T10:00:00Z" },
  { id: 10, reference: "INC-2024-116", productName: "Fake Panado Tablets", brand: "Panado", category: "Network", storeName: "Informal Trader", location: "Soweto, JHB", description: "Counterfeit pain meds without SAHPRA markings.", status: "new", priority: "high", isVipEscalated: "no", assignedTo: null, createdAt: "2024-06-29T15:00:00Z" },
  { id: 11, reference: "INC-2024-115", productName: "Counterfeit AirPods Pro", brand: "Apple", category: "Technical", storeName: "Tech World", location: "Sandton, JHB", description: "Fake Apple AirPods with inferior batteries.", status: "new", priority: "medium", isVipEscalated: "no", assignedTo: null, createdAt: "2024-06-30T09:00:00Z" },
  { id: 12, reference: "INC-2024-114", productName: "Expired Cooking Oil", brand: "Sunflower", category: "General", storeName: "Spar Township", location: "Khayelitsha, CT", description: "Expired oil being repackaged and resold.", status: "in_progress", priority: "high", isVipEscalated: "no", assignedTo: 5, createdAt: "2024-06-28T16:00:00Z" },
];

export const INITIAL_TASKS = [
  { id: 1, title: "Review financial statements", description: "Monthly audit of PIASA financials", status: "in_progress", priority: "high", assignedTo: 4, project: "Finance", progress: 65, dueDate: "2024-07-03T00:00:00Z", createdAt: "2024-06-28T09:00:00Z" },
  { id: 2, title: "Update security policies", description: "Review and update IT security policies", status: "not_started", priority: "high", assignedTo: 3, project: "IT Security", progress: 0, dueDate: "2024-07-05T00:00:00Z", createdAt: "2024-06-27T10:00:00Z" },
  { id: 3, title: "Client meeting preparation", description: "Prepare for quarterly board review", status: "in_progress", priority: "medium", assignedTo: 2, project: "Executive", progress: 40, dueDate: "2024-07-08T00:00:00Z", createdAt: "2024-06-26T14:00:00Z" },
  { id: 4, title: "Website content update", description: "Update website with latest articles", status: "completed", priority: "low", assignedTo: 8, project: "Marketing", progress: 100, dueDate: "2024-06-28T00:00:00Z", createdAt: "2024-06-20T09:00:00Z" },
  { id: 5, title: "Team performance review", description: "Q2 performance evaluations for all staff", status: "pending_review", priority: "high", assignedTo: 5, project: "HR", progress: 90, dueDate: "2024-07-01T00:00:00Z", createdAt: "2024-06-22T11:00:00Z" },
  { id: 6, title: "Inspect Mamelodi spaza shops", description: "Routine field inspection", status: "in_progress", priority: "critical", assignedTo: 6, project: "Field Operations", progress: 55, dueDate: "2024-07-05T00:00:00Z", createdAt: "2024-06-15T08:00:00Z" },
  { id: 7, title: "Compile Q2 counterfeit report", description: "Quarterly enforcement report", status: "not_started", priority: "medium", assignedTo: 7, project: "Compliance", progress: 0, dueDate: "2024-07-10T00:00:00Z", createdAt: "2024-06-20T09:00:00Z" },
  { id: 8, title: "Update product verification DB", description: "Add new verified products", status: "in_progress", priority: "medium", assignedTo: 3, project: "Technology", progress: 40, dueDate: "2024-07-08T00:00:00Z", createdAt: "2024-06-18T10:00:00Z" },
  { id: 9, title: "Train new inspectors", description: "Conduct training for new hires", status: "completed", priority: "high", assignedTo: 6, project: "Field Operations", progress: 100, dueDate: "2024-06-25T00:00:00Z", createdAt: "2024-06-01T08:00:00Z" },
  { id: 10, title: "Community awareness campaign", description: "Township counterfeit awareness", status: "not_started", priority: "medium", assignedTo: 8, project: "Marketing", progress: 10, dueDate: "2024-07-15T00:00:00Z", createdAt: "2024-06-25T14:00:00Z" },
  { id: 11, title: "Review Bellville seizure case", description: "R100M seizure evidence review", status: "pending_review", priority: "critical", assignedTo: 7, project: "Compliance", progress: 85, dueDate: "2024-07-01T00:00:00Z", createdAt: "2024-06-22T11:00:00Z" },
  { id: 12, title: "Server migration planning", description: "Plan cloud migration for Q3", status: "not_started", priority: "high", assignedTo: 3, project: "Technology", progress: 15, dueDate: "2024-07-12T00:00:00Z", createdAt: "2024-06-27T16:00:00Z" },
];

export const INITIAL_PROJECTS = [
  { id: 1, name: "Project Apollo", description: "Website redesign and modernisation", status: "On Track", progress: 75, department: "Technology", lead: "Mokoto Monnye" },
  { id: 2, name: "Counterfeit Watch 2024", description: "Nationwide counterfeit monitoring program", status: "On Track", progress: 60, department: "Field Operations", lead: "Samuel Mabitsela" },
  { id: 3, name: "Community Shield", description: "Township consumer education campaign", status: "At Risk", progress: 35, department: "Marketing", lead: "Tshepo Maake" },
  { id: 4, name: "Digital Transformation", description: "Full-stack system upgrade", status: "On Track", progress: 90, department: "Technology", lead: "Mokoto Monnye" },
  { id: 5, name: "Finance Modernisation", description: "New accounting and reporting systems", status: "Delayed", progress: 45, department: "Finance", lead: "Tumelo Morosi" },
];

export const INITIAL_DEADLINES = [
  { id: 1, title: "Q2 Financial Report", type: "Project", department: "Finance", dueDate: "2024-07-03", daysLeft: 2 },
  { id: 2, title: "Server Migration Plan", type: "Task", department: "Technology", dueDate: "2024-07-05", daysLeft: 4 },
  { id: 3, title: "Security Audit", type: "Task", department: "Compliance", dueDate: "2024-07-08", daysLeft: 7 },
  { id: 4, title: "Client Presentation", type: "Task", department: "Marketing", dueDate: "2024-07-10", daysLeft: 9 },
  { id: 5, title: "Budget Review", type: "Task", department: "Finance", dueDate: "2024-07-12", daysLeft: 11 },
];

export const INITIAL_NOTIFICATIONS = [
  { id: 1, title: "Ticket #INC-2024-125", message: "assigned to you", type: "ticket_assigned", isRead: "no", createdAt: "2024-06-30T08:00:00Z", entityId: 1 },
  { id: 2, title: "Task 'Server Migration'", message: "is due in 2 days", type: "task_due", isRead: "no", createdAt: "2024-06-30T07:45:00Z", entityId: 2 },
  { id: 3, title: "New comment on", message: "Project Apollo review", type: "mention", isRead: "no", createdAt: "2024-06-30T07:00:00Z", entityId: null },
  { id: 4, title: "Leave request from", message: "William Mathaba", type: "system", isRead: "yes", createdAt: "2024-06-29T16:00:00Z", entityId: null },
  { id: 5, title: "New announcement", message: "Company Townhall - July 5th", type: "system", isRead: "yes", createdAt: "2024-06-29T14:00:00Z", entityId: null },
];

export const INITIAL_ACTIVITY = [
  { id: 1, action: "TICKET_CREATED", entityType: "ticket", entityId: 12, performedBy: null, performedByName: "Public Report", details: "Ref: INC-2024-115 - Counterfeit AirPods Pro", createdAt: "2024-06-30T09:00:00Z" },
  { id: 2, action: "TASK_CREATED", entityType: "task", entityId: 12, performedBy: 3, performedByName: "Mokoto Monnye", details: "Server migration planning", createdAt: "2024-06-30T08:30:00Z" },
  { id: 3, action: "TICKET_ASSIGNED", entityType: "ticket", entityId: 1, performedBy: 1, performedByName: "Joachim Moobi", details: "Assigned INC-2024-125 to inspection team", createdAt: "2024-06-30T08:00:00Z" },
  { id: 4, action: "STATUS_CHANGED", entityType: "ticket", entityId: 3, performedBy: 6, performedByName: "Samuel Mabitsela", details: "assigned to in_progress", createdAt: "2024-06-29T18:00:00Z" },
  { id: 5, action: "VIP_ESCALATED", entityType: "ticket", entityId: 1, performedBy: 1, performedByName: "Joachim Moobi", details: "Baby formula case escalated to critical", createdAt: "2024-06-29T10:00:00Z" },
  { id: 6, action: "TASK_COMPLETED", entityType: "task", entityId: 4, performedBy: 8, performedByName: "Tshepo Maake", details: "Website content update completed", createdAt: "2024-06-28T16:00:00Z" },
  { id: 7, action: "TICKET_CREATED", entityType: "ticket", entityId: 6, performedBy: null, performedByName: "Inspector", details: "Ref: INC-2024-120 - Fake Coca Cola", createdAt: "2024-06-28T10:30:00Z" },
  { id: 8, action: "ASSIGNED", entityType: "ticket", entityId: 5, performedBy: 3, performedByName: "Mokoto Monnye", details: "Assigned to Samuel Mabitsela", createdAt: "2024-06-27T16:30:00Z" },
];

export const INITIAL_TEAM_PERFORMANCE = [
  { memberId: 1, name: "Joachim Moobi", role: "Director", tasksCompleted: 18, tasksTotal: 20, performance: 90 },
  { memberId: 2, name: "Thabo Masenya", role: "CEO", tasksCompleted: 15, tasksTotal: 18, performance: 83 },
  { memberId: 3, name: "Mokoto Monnye", role: "CIO", tasksCompleted: 22, tasksTotal: 25, performance: 88 },
  { memberId: 4, name: "Tumelo Morosi", role: "CFO", tasksCompleted: 20, tasksTotal: 22, performance: 91 },
  { memberId: 5, name: "Linda Kuna", role: "Head of Admin", tasksCompleted: 16, tasksTotal: 20, performance: 80 },
  { memberId: 6, name: "Samuel Mabitsela", role: "Chief Inspector", tasksCompleted: 28, tasksTotal: 32, performance: 88 },
  { memberId: 7, name: "William Mathaba", role: "Compliance Officer", tasksCompleted: 24, tasksTotal: 28, performance: 86 },
  { memberId: 8, name: "Tshepo Maake", role: "Marketing", tasksCompleted: 19, tasksTotal: 24, performance: 79 },
];

// ── localStorage helpers ───────────────────────────────────────────

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return fallback;
}

function saveToStorage(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

const KEYS = {
  staff: "piasa_staff_data",
  tickets: "piasa_tickets_data",
  tasks: "piasa_tasks_data",
  projects: "piasa_projects_data",
  deadlines: "piasa_deadlines_data",
  notifications: "piasa_notifications_data",
  activity: "piasa_activity_data",
  approvals: "piasa_approvals_data",
  leaves: "piasa_leaves_data",
  seeded: "piasa_data_seeded",
};

// ── Seed on first load ─────────────────────────────────────────────

export function seedDataIfNeeded() {
  if (localStorage.getItem(KEYS.seeded)) return;

  saveToStorage(KEYS.staff, INITIAL_STAFF);
  saveToStorage(KEYS.tickets, INITIAL_TICKETS);
  saveToStorage(KEYS.tasks, INITIAL_TASKS);
  saveToStorage(KEYS.projects, INITIAL_PROJECTS);
  saveToStorage(KEYS.deadlines, INITIAL_DEADLINES);
  saveToStorage(KEYS.notifications, INITIAL_NOTIFICATIONS);
  saveToStorage(KEYS.activity, INITIAL_ACTIVITY);
  saveToStorage(KEYS.approvals, [
    { id: 1, type: "Leave Request", requester: "William Mathaba", department: "Compliance", amount: null, description: "Annual leave - 5 days (July 8-12)", submitted: "2024-06-28", urgency: "normal", status: "pending" },
    { id: 2, type: "Expense Claim", requester: "Samuel Mabitsela", department: "Field Operations", amount: 4500, description: "Travel expenses for Mamelodi inspection", submitted: "2024-06-29", urgency: "high", status: "pending" },
    { id: 3, type: "Purchase Order", requester: "Mokoto Monnye", department: "Technology", amount: 85000, description: "New server equipment for data centre", submitted: "2024-06-27", urgency: "high", status: "pending" },
    { id: 4, type: "Leave Request", requester: "Tshepo Maake", department: "Marketing", amount: null, description: "Sick leave - 2 days", submitted: "2024-06-30", urgency: "normal", status: "pending" },
    { id: 5, type: "Training Budget", requester: "Linda Kuna", department: "Administration", amount: 15000, description: "Leadership training program Q3", submitted: "2024-06-26", urgency: "normal", status: "pending" },
    { id: 6, type: "Vendor Contract", requester: "Tumelo Morosi", department: "Finance", amount: 120000, description: "IT support services renewal - 12 months", submitted: "2024-06-25", urgency: "critical", status: "pending" },
    { id: 7, type: "Overtime Approval", requester: "Samuel Mabitsela", department: "Field Operations", amount: 3200, description: "Weekend raid operation overtime", submitted: "2024-06-29", urgency: "high", status: "pending" },
  ]);
  saveToStorage(KEYS.leaves, [
    { id: 1, staffId: 6, type: "Annual Leave", startDate: "2024-07-08", endDate: "2024-07-12", days: 5, reason: "Family vacation", status: "approved", approvedBy: "Joachim Moobi" },
    { id: 2, staffId: 8, type: "Sick Leave", startDate: "2024-07-01", endDate: "2024-07-02", days: 2, reason: "Medical appointment", status: "approved", approvedBy: "Linda Kuna" },
    { id: 3, staffId: 7, type: "Annual Leave", startDate: "2024-07-15", endDate: "2024-07-19", days: 5, reason: "Personal time", status: "pending", approvedBy: null },
    { id: 4, staffId: 3, type: "Study Leave", startDate: "2024-08-01", endDate: "2024-08-05", days: 5, reason: "IT Conference attendance", status: "pending", approvedBy: null },
    { id: 5, staffId: 5, type: "Sick Leave", startDate: "2024-06-28", endDate: "2024-06-28", days: 1, reason: "Not feeling well", status: "approved", approvedBy: "Joachim Moobi" },
    { id: 6, staffId: 2, type: "Annual Leave", startDate: "2024-08-12", endDate: "2024-08-23", days: 10, reason: "Overseas travel", status: "pending", approvedBy: null },
  ]);

  localStorage.setItem(KEYS.seeded, "1");
}

// ── Reactive Store API ─────────────────────────────────────────────

export type StoreKey = keyof typeof KEYS;

export function getStore<T>(key: StoreKey): T {
  const storageKey = KEYS[key];
  switch (key) {
    case "staff": return loadFromStorage(storageKey, INITIAL_STAFF) as T;
    case "tickets": return loadFromStorage(storageKey, INITIAL_TICKETS) as T;
    case "tasks": return loadFromStorage(storageKey, INITIAL_TASKS) as T;
    case "projects": return loadFromStorage(storageKey, INITIAL_PROJECTS) as T;
    case "deadlines": return loadFromStorage(storageKey, INITIAL_DEADLINES) as T;
    case "notifications": return loadFromStorage(storageKey, INITIAL_NOTIFICATIONS) as T;
    case "activity": return loadFromStorage(storageKey, INITIAL_ACTIVITY) as T;
    default: return loadFromStorage(storageKey, []) as T;
  }
}

export function setStore<T>(key: StoreKey, value: T) {
  saveToStorage(KEYS[key], value);
  window.dispatchEvent(new StorageEvent("storage", { key: KEYS[key] }));
}

export function addActivity(action: string, entityType: string, details: string, entityId?: number | null) {
  const activity = getStore<any[]>("activity");
  const user = JSON.parse(localStorage.getItem("piasa_staff") || "{}");
  const newEntry = {
    id: Date.now(),
    action,
    entityType,
    entityId: entityId || null,
    performedBy: user.id || null,
    performedByName: user.name || "System",
    details,
    createdAt: new Date().toISOString(),
  };
  setStore("activity", [newEntry, ...activity]);
}

export function getStaffName(id: number | null) {
  if (!id) return null;
  const staff = getStore<any[]>("staff");
  const s = staff.find((st: any) => st.id === id);
  return s?.name || null;
}

export function getStats() {
  const tickets = getStore<any[]>("tickets");
  const tasks = getStore<any[]>("tasks");
  const staff = getStore<any[]>("staff");
  const activity = getStore<any[]>("activity");
  const deadlines = getStore<any[]>("deadlines");
  const notifications = getStore<any[]>("notifications");
  const projects = getStore<any[]>("projects");
  const approvals = getStore<any[]>("approvals");

  const ticketStats = { total: 0, new: 0, assigned: 0, inProgress: 0, escalated: 0, resolved: 0, highPriority: 0 };
  tickets.forEach((t: any) => {
    ticketStats.total++;
    if (t.status === "new") ticketStats.new++;
    if (t.status === "assigned") ticketStats.assigned++;
    if (t.status === "in_progress") ticketStats.inProgress++;
    if (t.isVipEscalated === "yes") ticketStats.escalated++;
    if (t.status === "resolved") ticketStats.resolved++;
    if (t.priority === "high" || t.priority === "critical") ticketStats.highPriority++;
  });

  const taskStats = { total: 0, myTasks: 0, open: 0, completed: 0, inProgress: 0, overdue: 5 };
  tasks.forEach((t: any) => {
    taskStats.total++;
    if (t.status === "not_started") taskStats.open++;
    if (t.status === "completed") taskStats.completed++;
    if (t.status === "in_progress") taskStats.inProgress++;
  });
  taskStats.myTasks = tasks.filter((t: any) => t.status !== "completed").length;

  return {
    tickets: ticketStats,
    tasks: taskStats,
    staff: staff.length,
    departments: 7,
    projectCount: projects.length,
    pendingApprovals: approvals.filter((a: any) => a.status === "pending").length,
    productivityScore: 87,
    slaCompliance: 92,
    recentTickets: tickets.slice(0, 10),
    recentTasks: tasks.slice(0, 10),
    recentActivity: activity.slice(0, 10),
    deadlines,
    notifications,
    teamPerformance: INITIAL_TEAM_PERFORMANCE,
    projects,
  };
}

// Legacy exports for compatibility during transition
export const LOCAL_STAFF = INITIAL_STAFF;
export const LOCAL_DEPARTMENTS = INITIAL_DEPARTMENTS;
export const LOCAL_TICKETS = INITIAL_TICKETS;
export const LOCAL_TASKS = INITIAL_TASKS;
export const LOCAL_PROJECTS = INITIAL_PROJECTS;
export const LOCAL_DEADLINES = INITIAL_DEADLINES;
export const LOCAL_NOTIFICATIONS = INITIAL_NOTIFICATIONS;
export const LOCAL_ACTIVITY = INITIAL_ACTIVITY;
export const LOCAL_TEAM_PERFORMANCE = INITIAL_TEAM_PERFORMANCE;
export const getLocalStats = getStats;
