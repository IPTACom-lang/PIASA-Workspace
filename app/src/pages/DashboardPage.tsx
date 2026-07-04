import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  TrendingUp, TrendingDown, DollarSign, Users, ClipboardList,
  TicketCheck, CheckCircle, AlertTriangle, Clock, Crown, Star,
  ArrowUpRight, ArrowDownRight, Bell, Calendar, Zap, Target,
  BarChart3, PieChart, Activity, Shield, Wallet, ShoppingCart,
  Package, Monitor, FileText, Brain, Sparkles, ChevronRight,
  Briefcase, Percent, Globe, Award, Flame, Eye, Heart,
  MessageSquare, Video, Mail, Download, RefreshCw, Filter,
  Search, Plus, MoreHorizontal, X
} from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";
import { detectRole, getDashboardWidgets, type UserRole } from "@/lib/roles";

// ── Glass Card ─────────────────────────────────────────────────────
function GlassCard({ children, className = "", onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  return (
    <div onClick={onClick} className={`bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 shadow-sm shadow-slate-200/30 dark:shadow-none hover:shadow-lg hover:shadow-slate-200/40 dark:hover:shadow-slate-900/40 transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
}

// ── Stat Card ──────────────────────────────────────────────────────
function StatCard({ title, value, change, changeType, icon: Icon, iconBg, onClick }: any) {
  return (
    <GlassCard onClick={onClick} className="p-5 cursor-pointer group hover:-translate-y-0.5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1 tracking-tight">{value}</p>
        </div>
        <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center shadow-sm`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      {change && (
        <div className="flex items-center gap-1.5">
          {changeType === "up" ? <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" /> : <ArrowDownRight className="w-3.5 h-3.5 text-red-500" />}
          <span className={`text-[11px] font-semibold ${changeType === "up" ? "text-emerald-500" : "text-red-500"}`}>{change}</span>
          <span className="text-[10px] text-slate-400">vs last month</span>
        </div>
      )}
    </GlassCard>
  );
}

// ── Mini Chart ─────────────────────────────────────────────────────
function MiniChart({ data, color = "#3B82F6" }: { data: number[]; color?: string }) {
  const max = Math.max(...data, 1);
  const points = data.map((v, i) => `${(i / (data.length - 1)) * 100},${100 - (v / max) * 100}`).join(" ");
  return (
    <svg viewBox="0 0 100 40" className="w-full h-10">
      <polyline fill="none" stroke={color} strokeWidth="2" points={points} />
      <polygon fill={`${color}20`} stroke="none" points={`0,100 ${points} 100,100`} />
    </svg>
  );
}

// ── Progress Ring ──────────────────────────────────────────────────
function ProgressRing({ value, color = "#3B82F6", size = 60, label }: { value: number; color?: string; size?: number; label?: string }) {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e2e8f0" strokeWidth="5" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="5" strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" />
        <text x={size/2} y={size/2} textAnchor="middle" className="text-[10px] font-bold fill-slate-700 dark:fill-white" transform={`rotate(90 ${size/2} ${size/2})`}>{value}%</text>
      </svg>
      {label && <span className="text-[9px] text-slate-400">{label}</span>}
    </div>
  );
}

// ── Main Dashboard ─────────────────────────────────────────────────
export default function DashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [userRole, setUserRole] = useState<UserRole>("employee");
  const [tasks] = useDataStore<any[]>("tasks");
  const [tickets] = useDataStore<any[]>("tickets");
  const [approvals] = useDataStore<any[]>("approvals");
  const [projects] = useDataStore<any[]>("projects");
  const [staff] = useDataStore<any[]>("staff");
  const [activity] = useDataStore<any[]>("activity");
  const [notifications] = useDataStore<any[]>("notifications");
  const [leaves] = useDataStore<any[]>("leaves");

  useEffect(() => {
    const stored = localStorage.getItem("piasa_staff");
    if (stored) {
      const u = JSON.parse(stored);
      setUser(u);
      setUserRole(detectRole(u.department, u.role));
    }
  }, []);

  if (!user) return null;

  const widgets = getDashboardWidgets(userRole);
  const pendingApprovals = approvals.filter((a: any) => a.status === "pending").length;
  const openTickets = tickets.filter((t: any) => ["new", "assigned", "in_progress"].includes(t.status)).length;
  const vipTickets = tickets.filter((t: any) => t.isVipEscalated === "yes").length;
  const myTasks = tasks.filter((t: any) => t.status !== "completed").length;
  const completedTasks = tasks.filter((t: any) => t.status === "completed").length;
  const leavePending = leaves.filter((l: any) => l.status === "pending").length;

  // Chart data
  const revenueData = [45, 52, 48, 65, 72, 68, 78, 85, 92, 88, 95, 102];
  const ticketTrend = [8, 12, 6, 15, 10, 18, 14, 20, 16, 22, 12, tickets.length];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      {/* Welcome Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Welcome back, {user.name?.split(" ")[0]}
            </h1>
            <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 text-[9px] font-bold border border-amber-200">
              {ROLE_CONFIG[userRole]?.label || "STAFF"}
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Here's your {userRole} dashboard for {new Date().toLocaleDateString("en-ZA", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => navigate("/workspace/tasks")} className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#1B2D4F] to-[#2B4D7F] text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-900/20 hover:shadow-xl hover:shadow-blue-900/30 transition-all">
            <Plus className="w-3.5 h-3.5" /> New Task
          </button>
          <button onClick={() => navigate("/workspace/tickets")} className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
            <TicketCheck className="w-3.5 h-3.5" /> New Ticket
          </button>
        </div>
      </div>

      {/* ── DIRECTOR VIEW ──────────────────────────────────────────── */}
      {userRole === "director" && (
        <div className="space-y-6">
          {/* Executive KPI Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <StatCard title="Total Revenue" value="R12.4M" change="+12.5%" changeType="up" icon={DollarSign} iconBg="bg-emerald-50 text-emerald-600" onClick={() => navigate("/workspace/finance")} />
            <StatCard title="Monthly Profit" value="R2.8M" change="+8.2%" changeType="up" icon={TrendingUp} iconBg="bg-blue-50 text-blue-600" />
            <StatCard title="Active Projects" value={projects.length.toString()} change="+2" changeType="up" icon={Briefcase} iconBg="bg-purple-50 text-purple-600" onClick={() => navigate("/workspace/projects")} />
            <StatCard title="Pending Approvals" value={pendingApprovals.toString()} change="3 urgent" changeType="down" icon={CheckCircle} iconBg="bg-amber-50 text-amber-600" onClick={() => navigate("/workspace/approvals")} />
            <StatCard title="VIP Tickets" value={vipTickets.toString()} icon={Crown} iconBg="bg-amber-50 text-amber-600" onClick={() => navigate("/workspace/tickets")} />
            <StatCard title="Staff Count" value={staff.length.toString()} change="+1" changeType="up" icon={Users} iconBg="bg-cyan-50 text-cyan-600" onClick={() => navigate("/workspace/team")} />
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            {/* Revenue Chart */}
            <GlassCard className="lg:col-span-2 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Company Performance</h3>
                  <p className="text-[11px] text-slate-400">Revenue trend (ZAR millions)</p>
                </div>
                <div className="flex items-center gap-1">
                  {["1W", "1M", "3M", "1Y"].map(p => (
                    <button key={p} className="px-2 py-1 rounded-lg text-[10px] font-medium bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-200">{p}</button>
                  ))}
                </div>
              </div>
              <div className="h-40 flex items-end gap-2">
                {revenueData.map((v, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-md transition-all hover:from-blue-600 hover:to-blue-500" style={{ height: `${(v / 110) * 100}%` }} />
                    {i % 2 === 0 && <span className="text-[8px] text-slate-400">{["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i]}</span>}
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Company Health */}
            <GlassCard className="p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Company Health</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-600 dark:text-slate-300">Overall Score</span>
                  <ProgressRing value={87} color="#10B981" size={50} />
                </div>
                <div className="space-y-2.5">
                  {[
                    { label: "Financial Health", value: 92, color: "bg-emerald-500" },
                    { label: "Operations", value: 78, color: "bg-blue-500" },
                    { label: "Team Performance", value: 85, color: "bg-violet-500" },
                    { label: "Risk Level", value: 15, color: "bg-red-500" },
                  ].map(item => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className="text-slate-500 dark:text-slate-400">{item.label}</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">{item.value}%</span>
                      </div>
                      <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full transition-all`} style={{ width: `${item.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            {/* Approval Queue */}
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-amber-500" /> Approval Queue
                </h3>
                <button onClick={() => navigate("/workspace/approvals")} className="text-[10px] text-blue-500 hover:text-blue-600 font-medium">View All</button>
              </div>
              <div className="space-y-2.5">
                {approvals.filter((a: any) => a.status === "pending").slice(0, 4).map((a: any) => (
                  <div key={a.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-700/40 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer" onClick={() => navigate("/workspace/approvals")}>
                    <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4 text-amber-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-medium text-slate-700 dark:text-slate-200 truncate">{a.type}</p>
                      <p className="text-[9px] text-slate-400">{a.requester} &middot; {a.urgency === "critical" ? "Urgent" : "Normal"}</p>
                    </div>
                    {a.amount && <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-300">R{a.amount?.toLocaleString?.() || a.amount}</span>}
                  </div>
                ))}
                {pendingApprovals === 0 && <p className="text-xs text-slate-400 text-center py-4">No pending approvals</p>}
              </div>
            </GlassCard>

            {/* Strategic Projects */}
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-purple-500" /> Strategic Projects
                </h3>
                <button onClick={() => navigate("/workspace/projects")} className="text-[10px] text-blue-500 hover:text-blue-600 font-medium">View All</button>
              </div>
              <div className="space-y-3">
                {projects.map(p => (
                  <div key={p.id}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-medium text-slate-700 dark:text-slate-200">{p.name}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${p.status === "On Track" ? "bg-emerald-50 text-emerald-600" : p.status === "At Risk" ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"}`}>{p.status}</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-violet-400 rounded-full" style={{ width: `${p.progress}%` }} />
                    </div>
                    <div className="flex items-center justify-between mt-0.5">
                      <span className="text-[9px] text-slate-400">{p.lead}</span>
                      <span className="text-[9px] text-slate-500 font-medium">{p.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Recent Activity + Alerts */}
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-500" /> Executive Activity
                </h3>
              </div>
              <div className="space-y-3 max-h-[280px] overflow-y-auto">
                {activity.slice(0, 6).map((a, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#1B2D4F] to-[#3B5B8D] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white text-[7px] font-bold">{(a.performedByName || "S")[0]}</span>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-700 dark:text-slate-300"><span className="font-medium">{a.performedByName || "System"}</span> {a.action.toLowerCase().replace(/_/g, " ")}</p>
                      <p className="text-[9px] text-slate-400">{a.details}</p>
                      <p className="text-[8px] text-slate-400 mt-0.5">{new Date(a.createdAt).toLocaleTimeString("en-ZA", { hour: "2-digit", minute: "2-digit" })}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* ── EXECUTIVE VIEW ─────────────────────────────────────────── */}
      {userRole === "executive" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard title="Department KPI" value="87%" change="+3%" changeType="up" icon={Target} iconBg="bg-blue-50 text-blue-600" />
            <StatCard title="Active Projects" value={projects.length.toString()} icon={Briefcase} iconBg="bg-purple-50 text-purple-600" />
            <StatCard title="Pending Requests" value={pendingApprovals.toString()} icon={Clock} iconBg="bg-amber-50 text-amber-600" />
            <StatCard title="Escalated Tickets" value={vipTickets.toString()} icon={AlertTriangle} iconBg="bg-red-50 text-red-600" />
          </div>
          <div className="grid lg:grid-cols-2 gap-5">
            <GlassCard className="p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Operational Reports</h3>
              <MiniChart data={[65, 72, 68, 78, 85, 80, 88, 92, 87, 95]} color="#8B5CF6" />
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Upcoming Meetings</h3>
              {[
                { title: "Board Strategy Review", time: "10:00 AM", date: "Today" },
                { title: "Department Head Sync", time: "2:00 PM", date: "Today" },
                { title: "Q3 Planning Session", time: "9:00 AM", date: "Tomorrow" },
              ].map((m, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/60 dark:bg-slate-700/30 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center"><Calendar className="w-4 h-4 text-blue-500" /></div>
                  <div className="flex-1"><p className="text-xs font-medium text-slate-700 dark:text-slate-200">{m.title}</p><p className="text-[10px] text-slate-400">{m.date} at {m.time}</p></div>
                </div>
              ))}
            </GlassCard>
          </div>
        </div>
      )}

      {/* ── FINANCE VIEW ───────────────────────────────────────────── */}
      {userRole === "finance" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard title="Monthly Revenue" value="R1.2M" change="+15%" changeType="up" icon={DollarSign} iconBg="bg-emerald-50 text-emerald-600" />
            <StatCard title="Expenses" value="R840K" change="-5%" changeType="up" icon={TrendingDown} iconBg="bg-red-50 text-red-600" />
            <StatCard title="Net Profit" value="R360K" change="+22%" changeType="up" icon={TrendingUp} iconBg="bg-blue-50 text-blue-600" />
            <StatCard title="Pending Payments" value="R125K" icon={Clock} iconBg="bg-amber-50 text-amber-600" />
          </div>
          <div className="grid lg:grid-cols-3 gap-5">
            <GlassCard className="p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Revenue Breakdown</h3>
              <div className="space-y-3">
                {["Government Contracts", "Private Sector", "Membership Fees", "Consulting"].map((cat, i) => (
                  <div key={cat}>
                    <div className="flex items-center justify-between text-[11px] mb-1"><span className="text-slate-600 dark:text-slate-300">{cat}</span><span className="font-semibold text-slate-700 dark:text-slate-200">{[45, 30, 15, 10][i]}%</span></div>
                    <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full"><div className="h-full bg-emerald-500 rounded-full" style={{ width: `${[45, 30, 15, 10][i]}%` }} /></div>
                  </div>
                ))}
              </div>
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Cash Flow</h3>
              <MiniChart data={[120, 135, 128, 142, 138, 155, 148, 160, 172, 165]} color="#10B981" />
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Budget Utilization</h3>
              <div className="flex items-center justify-center py-4">
                <ProgressRing value={72} color="#3B82F6" size={80} label="Overall" />
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* ── IT VIEW ────────────────────────────────────────────────── */}
      {userRole === "it" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard title="Open Tickets" value={openTickets.toString()} icon={TicketCheck} iconBg="bg-blue-50 text-blue-600" onClick={() => navigate("/workspace/tickets")} />
            <StatCard title="Critical" value={tickets.filter((t: any) => t.priority === "critical").length.toString()} icon={AlertTriangle} iconBg="bg-red-50 text-red-600" />
            <StatCard title="System Health" value="98%" icon={Shield} iconBg="bg-emerald-50 text-emerald-600" />
            <StatCard title="Assets" value="24" icon={Monitor} iconBg="bg-purple-50 text-purple-600" />
          </div>
          <div className="grid lg:grid-cols-2 gap-5">
            <GlassCard className="p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Ticket Performance</h3>
              <MiniChart data={[5, 8, 12, 6, 15, 10, 18, 14, tickets.length]} color="#3B82F6" />
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">System Status</h3>
              <div className="space-y-2.5">
                {["API Gateway", "Database Cluster", "Auth Service", "File Storage", "Email Service", "Backup System"].map(svc => (
                  <div key={svc} className="flex items-center justify-between p-2 rounded-lg bg-slate-50/60 dark:bg-slate-700/30">
                    <span className="text-xs text-slate-600 dark:text-slate-300">{svc}</span>
                    <span className="flex items-center gap-1.5 text-[10px]"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" /><span className="text-emerald-600 dark:text-emerald-400 font-medium">Operational</span></span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* ── HR VIEW ────────────────────────────────────────────────── */}
      {userRole === "hr" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard title="Employees" value={staff.length.toString()} change="+1" changeType="up" icon={Users} iconBg="bg-blue-50 text-blue-600" />
            <StatCard title="Attendance" value="96%" change="+2%" changeType="up" icon={UserCheck} iconBg="bg-emerald-50 text-emerald-600" />
            <StatCard title="Leave Requests" value={leavePending.toString()} icon={Calendar} iconBg="bg-amber-50 text-amber-600" onClick={() => navigate("/workspace/leaves")} />
            <StatCard title="Reviews Due" value="3" icon={Award} iconBg="bg-purple-50 text-purple-600" />
          </div>
          <div className="grid lg:grid-cols-2 gap-5">
            <GlassCard className="p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Department Distribution</h3>
              <div className="space-y-2.5">
                {["Executive", "Finance", "Technology", "Administration", "Field Operations", "Compliance", "Marketing"].map((dept, i) => {
                  const count = staff.filter((s: any) => s.department === dept).length;
                  return (
                    <div key={dept}>
                      <div className="flex items-center justify-between text-[11px]"><span className="text-slate-600 dark:text-slate-300">{dept}</span><span className="font-semibold text-slate-700 dark:text-slate-200">{count}</span></div>
                      <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full mt-0.5"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${(count / staff.length) * 100}%` }} /></div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Upcoming Birthdays</h3>
              <div className="space-y-2.5">
                {staff.filter((s: any) => s.birthday).sort((a: any, b: any) => {
                  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
                  return months.indexOf(a.birthday.split(" ")[0]) - months.indexOf(b.birthday.split(" ")[0]);
                }).slice(0, 4).map((s: any) => (
                  <div key={s.id} className="flex items-center gap-3 p-2 rounded-xl bg-slate-50/60 dark:bg-slate-700/30">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1B2D4F] to-[#3B5B8D] flex items-center justify-center"><span className="text-white text-[8px] font-bold">{s.name[0]}</span></div>
                    <div className="flex-1"><p className="text-xs font-medium text-slate-700 dark:text-slate-200">{s.name}</p><p className="text-[10px] text-slate-400">{s.role}</p></div>
                    <span className="text-[10px] text-slate-500">{s.birthday}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* ── EMPLOYEE VIEW ──────────────────────────────────────────── */}
      {(userRole === "employee" || userRole === "procurement" || userRole === "sales") && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard title="My Tasks" value={myTasks.toString()} icon={ClipboardList} iconBg="bg-purple-50 text-purple-600" onClick={() => navigate("/workspace/tasks")} />
            <StatCard title="My Tickets" value={tickets.filter((t: any) => t.assignedTo === user.id).length.toString()} icon={TicketCheck} iconBg="bg-blue-50 text-blue-600" onClick={() => navigate("/workspace/tickets")} />
            <StatCard title="Completed" value={completedTasks.toString()} icon={CheckCircle} iconBg="bg-emerald-50 text-emerald-600" />
            <StatCard title="Team Size" value={staff.length.toString()} icon={Users} iconBg="bg-cyan-50 text-cyan-600" onClick={() => navigate("/workspace/team")} />
          </div>
          <div className="grid lg:grid-cols-3 gap-5">
            <GlassCard className="p-5 lg:col-span-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">My Tasks</h3>
              <div className="space-y-2">
                {tasks.filter((t: any) => t.status !== "completed").slice(0, 5).map((t: any) => (
                  <div key={t.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/60 dark:bg-slate-700/30">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ background: t.priority === "critical" ? "#EF4444" : t.priority === "high" ? "#F97316" : "#3B82F6" }} />
                    <div className="flex-1 min-w-0"><p className="text-xs text-slate-700 dark:text-slate-200 truncate">{t.title}</p><p className="text-[9px] text-slate-400">{t.project}</p></div>
                    <div className="h-1.5 w-16 bg-slate-200 dark:bg-slate-600 rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${t.progress}%` }} /></div>
                    <span className="text-[9px] text-slate-400 shrink-0">{t.progress}%</span>
                  </div>
                ))}
              </div>
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "New Task", icon: Plus, action: () => navigate("/workspace/tasks"), color: "bg-purple-50 text-purple-600" },
                  { label: "New Ticket", icon: TicketCheck, action: () => navigate("/workspace/tickets"), color: "bg-blue-50 text-blue-600" },
                  { label: "Request Leave", icon: Calendar, action: () => navigate("/workspace/leaves"), color: "bg-amber-50 text-amber-600" },
                  { label: "Team Chat", icon: MessageSquare, action: () => {}, color: "bg-cyan-50 text-cyan-600" },
                  { label: "Upload File", icon: FileText, action: () => navigate("/workspace/files"), color: "bg-emerald-50 text-emerald-600" },
                  { label: "Settings", icon: Zap, action: () => navigate("/workspace/settings"), color: "bg-slate-50 text-slate-600" },
                ].map(action => (
                  <button key={action.label} onClick={action.action} className={`flex flex-col items-center gap-1.5 p-3 rounded-xl ${action.color} hover:opacity-80 transition-opacity`}>
                    <action.icon className="w-4 h-4" />
                    <span className="text-[9px] font-medium">{action.label}</span>
                  </button>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* ── COMMON BOTTOM SECTION ──────────────────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Ticket Trend */}
        <GlassCard className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Ticket Volume</h3>
            <span className="text-[10px] text-slate-400">Last 12 periods</span>
          </div>
          <MiniChart data={ticketTrend} color="#F59E0B" />
        </GlassCard>

        {/* Notifications */}
        <GlassCard className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Notifications</h3>
            <button className="text-[10px] text-blue-500">Mark all read</button>
          </div>
          <div className="space-y-2.5 max-h-[120px] overflow-y-auto">
            {notifications.slice(0, 3).map(n => (
              <div key={n.id} className={`flex items-start gap-2.5 p-2 rounded-lg ${n.isRead === "no" ? "bg-blue-50/40 dark:bg-blue-950/20" : ""}`}>
                <Bell className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <div><p className="text-[11px] text-slate-700 dark:text-slate-200">{n.title}</p><p className="text-[9px] text-slate-400">{n.message}</p></div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* AI Insights */}
        <GlassCard className="p-5 bg-gradient-to-br from-violet-500/5 to-purple-500/5 dark:from-violet-900/10 dark:to-purple-900/10">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-violet-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">AI Insights</h3>
          </div>
          <div className="space-y-2.5">
            <div className="flex items-start gap-2"><Zap className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" /><p className="text-[11px] text-slate-600 dark:text-slate-300">{vipTickets} VIP tickets need executive attention</p></div>
            <div className="flex items-start gap-2"><TrendingUp className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" /><p className="text-[11px] text-slate-600 dark:text-slate-300">Productivity up 12% compared to last month</p></div>
            <div className="flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-red-500 shrink-0 mt-0.5" /><p className="text-[11px] text-slate-600 dark:text-slate-300">{pendingApprovals} approvals pending in queue</p></div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

import { UserCheck as UserCheckIcon } from "lucide-react";
const ROLE_CONFIG = {
  director: { label: "DIRECTOR" },
  executive: { label: "EXECUTIVE" },
  finance: { label: "FINANCE" },
  hr: { label: "HR" },
  it: { label: "IT" },
  sales: { label: "SALES" },
  procurement: { label: "PROCUREMENT" },
  employee: { label: "STAFF" },
};
