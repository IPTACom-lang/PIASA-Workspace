// ── PIASA Enterprise Role Engine ───────────────────────────────────

export type UserRole = "director" | "executive" | "finance" | "hr" | "it" | "sales" | "procurement" | "employee";

export interface RoleConfig {
  label: string;
  level: number;
  color: string;
  bg: string;
  border: string;
  description: string;
}

export const ROLE_CONFIG: Record<UserRole, RoleConfig> = {
  director: { label: "DIRECTOR", level: 1, color: "text-amber-600", bg: "bg-gradient-to-r from-amber-50 to-yellow-50", border: "border-amber-300", description: "Full executive control" },
  executive: { label: "EXECUTIVE", level: 2, color: "text-amber-600", bg: "bg-gradient-to-r from-amber-50 to-yellow-50", border: "border-amber-300", description: "Department leadership" },
  finance: { label: "FINANCE", level: 3, color: "text-emerald-600", bg: "bg-gradient-to-r from-emerald-50 to-green-50", border: "border-emerald-300", description: "Financial management" },
  hr: { label: "HR", level: 3, color: "text-purple-600", bg: "bg-gradient-to-r from-purple-50 to-violet-50", border: "border-purple-300", description: "Human resources" },
  it: { label: "IT", level: 3, color: "text-blue-600", bg: "bg-gradient-to-r from-blue-50 to-indigo-50", border: "border-blue-300", description: "Technology operations" },
  sales: { label: "SALES", level: 3, color: "text-orange-600", bg: "bg-gradient-to-r from-orange-50 to-amber-50", border: "border-orange-300", description: "Sales operations" },
  procurement: { label: "PROCUREMENT", level: 3, color: "text-cyan-600", bg: "bg-gradient-to-r from-cyan-50 to-teal-50", border: "border-cyan-300", description: "Procurement" },
  employee: { label: "STAFF", level: 4, color: "text-slate-600", bg: "bg-gradient-to-r from-slate-50 to-gray-50", border: "border-slate-300", description: "General staff" },
};

// Map department to primary role
export function detectRole(department: string, role: string): UserRole {
  if (role === "Director") return "director";
  if (role.includes("Chief Executive")) return "executive";
  if (department === "Finance" || role.includes("Financial") || role.includes("CFO")) return "finance";
  if (department === "Technology" || role.includes("Information") || role.includes("CIO")) return "it";
  if (department === "Administration" || role.includes("Admin") || role.includes("HR")) return "hr";
  if (department === "Marketing" || role.includes("Marketing") || role.includes("Sales")) return "sales";
  if (department === "Field Operations" || role.includes("Inspector")) return "procurement";
  if (department === "Compliance") return "employee";
  return "employee";
}

// Sidebar items filtered by role
export interface SidebarItem {
  to: string;
  label: string;
  icon: string;
  roles: UserRole[];
  badge?: string;
}

export const SIDEBAR_ITEMS: { section: string; items: { to: string; label: string; icon: string; roles: UserRole[] }[] }[] = [
  { section: "", items: [
    { to: "/dashboard", label: "Dashboard", icon: "LayoutDashboard", roles: ["director", "executive", "finance", "hr", "it", "sales", "procurement", "employee"] },
  ]},
  { section: "Operations", items: [
    { to: "/workspace/tasks", label: "Tasks", icon: "ClipboardList", roles: ["director", "executive", "finance", "hr", "it", "sales", "procurement", "employee"] },
    { to: "/workspace/projects", label: "Projects", icon: "FolderKanban", roles: ["director", "executive", "finance", "it", "sales", "procurement"] },
    { to: "/workspace/tickets", label: "Tickets", icon: "TicketCheck", roles: ["director", "executive", "it", "hr", "finance", "sales", "procurement", "employee"] },
    { to: "/workspace/calendar", label: "Calendar", icon: "CalendarDays", roles: ["director", "executive", "finance", "hr", "it", "sales", "procurement", "employee"] },
    { to: "/workspace/approvals", label: "Approvals", icon: "CheckCircle", roles: ["director", "executive", "finance", "hr"] },
  ]},
  { section: "People", items: [
    { to: "/workspace/team", label: "Team Directory", icon: "Users", roles: ["director", "executive", "finance", "hr", "it", "sales", "procurement", "employee"] },
    { to: "/workspace/departments", label: "Departments", icon: "Building2", roles: ["director", "executive", "hr", "it"] },
    { to: "/workspace/attendance", label: "Attendance", icon: "UserCheck", roles: ["director", "executive", "hr"] },
    { to: "/workspace/leaves", label: "Leaves", icon: "Calendar", roles: ["director", "executive", "finance", "hr", "it", "sales", "procurement", "employee"] },
    { to: "/workspace/timesheets", label: "Timesheets", icon: "Clock", roles: ["director", "executive", "hr", "finance"] },
    { to: "/workspace/performance", label: "Performance", icon: "TrendingUp", roles: ["director", "executive", "hr"] },
  ]},
  { section: "Finance", items: [
    { to: "/workspace/finance", label: "Finance", icon: "Wallet", roles: ["director", "executive", "finance"] },
    { to: "/workspace/procurement", label: "Procurement", icon: "ShoppingCart", roles: ["director", "executive", "procurement", "finance"] },
    { to: "/workspace/inventory", label: "Inventory", icon: "Package", roles: ["director", "executive", "procurement", "it"] },
    { to: "/workspace/assets", label: "Assets", icon: "Monitor", roles: ["director", "executive", "it", "finance"] },
  ]},
  { section: "Resources", items: [
    { to: "/workspace/files", label: "Files", icon: "FileArchive", roles: ["director", "executive", "finance", "hr", "it", "sales", "procurement", "employee"] },
    { to: "/workspace/knowledge", label: "Knowledge Base", icon: "BookOpen", roles: ["director", "executive", "finance", "hr", "it", "sales", "procurement", "employee"] },
  ]},
  { section: "Intelligence", items: [
    { to: "/workspace/reports", label: "Reports", icon: "BarChart3", roles: ["director", "executive", "finance", "hr", "it", "sales"] },
    { to: "/workspace/analytics", label: "Analytics", icon: "PieChart", roles: ["director", "executive", "finance", "sales"] },
    { to: "/workspace/bi", label: "Business Intelligence", icon: "Brain", roles: ["director", "executive", "finance"] },
    { to: "/workspace/audit", label: "Audit Logs", icon: "ShieldCheck", roles: ["director", "executive", "it"] },
  ]},
  { section: "System", items: [
    { to: "/workspace/announcements", label: "Announcements", icon: "Megaphone", roles: ["director", "executive", "finance", "hr", "it", "sales", "procurement", "employee"] },
    { to: "/workspace/settings", label: "Settings", icon: "Settings", roles: ["director", "executive", "finance", "hr", "it", "sales", "procurement", "employee"] },
  ]},
];

// Dashboard widgets per role
export function getDashboardWidgets(role: UserRole) {
  const common = ["recentActivity", "notifications", "quickActions"];
  switch (role) {
    case "director":
      return ["executiveOverview", "companyKPIs", "revenue", "profit", "approvalQueue", "strategicProjects", "vipTickets", "companyHealth", "budgetUtilization", "cashflow", "boardMeetings", "employeeSatisfaction", "pendingContracts", "biInsights", ...common];
    case "executive":
      return ["departmentKPIs", "projectHealth", "budgetOverview", "pendingRequests", "escalatedTickets", "operationalReports", "upcomingMeetings", "departmentPerformance", "employeeTrends", ...common];
    case "finance":
      return ["monthlyRevenue", "expenses", "profit", "outstandingPayments", "invoices", "payroll", "cashFlow", "taxSummary", "budgetUtilization", "purchaseRequests", "revenueChart", "expenseChart", ...common];
    case "hr":
      return ["employeeCount", "attendanceRate", "leaveRequests", "recruitment", "upcomingInterviews", "birthdays", "performanceReviews", "newHires", "trainingPrograms", "employeeSatisfaction", ...common];
    case "it":
      return ["openTickets", "criticalTickets", "networkHealth", "systemHealth", "assets", "serverMonitoring", "softwareLicenses", "securityAlerts", "incidentReports", "ticketPerformance", ...common];
    case "sales":
      return ["salesFunnel", "topCustomers", "revenueTargets", "monthlyRevenue", "leadStatus", "salesAnalytics", ...common];
    case "procurement":
      return ["pendingPurchases", "vendorPerformance", "inventoryStatus", "procurementAnalytics", ...common];
    case "employee":
      return ["myTasks", "myTickets", "myCalendar", "upcomingDeadlines", "teamPerformance", "announcements", ...common];
    default:
      return common;
  }
}

export function canAccess(route: string, role: UserRole): boolean {
  for (const group of SIDEBAR_ITEMS) {
    for (const item of group.items) {
      if (item.to === route) return item.roles.includes(role);
    }
  }
  return true; // Public routes
}
