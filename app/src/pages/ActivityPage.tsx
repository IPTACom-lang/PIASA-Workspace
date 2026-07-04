import { useState } from "react";
import { Activity, Filter, Search, Shield, ClipboardList, TicketCheck, CheckCircle, UserCheck, XCircle, Crown, Calendar, Clock } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";

const ACTION_ICONS: Record<string, typeof Activity> = {
  TICKET_CREATED: TicketCheck,
  TICKET_ASSIGNED: UserCheck,
  STATUS_CHANGED: Clock,
  VIP_ESCALATED: Crown,
  TASK_CREATED: ClipboardList,
  TASK_COMPLETED: CheckCircle,
  TASK_DELETED: XCircle,
  APPROVAL_CREATED: ClipboardList,
  APPROVAL_APPROVED: CheckCircle,
  APPROVAL_REJECTED: XCircle,
  PROJECT_CREATED: Shield,
  PROJECT_DELETED: XCircle,
  LEAVE_REQUESTED: Calendar,
  LEAVE_APPROVED: CheckCircle,
  LEAVE_REJECTED: XCircle,
};

export default function ActivityPage() {
  const [activity] = useDataStore<any[]>("activity");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = activity.filter(a => {
    const matchesSearch = (a.details + (a.performedByName || "")).toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || a.entityType === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Audit Logs</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">{activity.length} recorded activities</p>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative max-w-xs">
          <Search className="w-3.5 h-3.5 text-warm-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search activity..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs dark:text-white" />
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          {["all", "ticket", "task", "approval", "project", "leave"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-colors ${filter === f ? "bg-[#1B2D4F] text-white" : "bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700 text-warm-500"}`}>
              {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map(a => {
          const Icon = ACTION_ICONS[a.action] || Activity;
          return (
            <div key={a.id} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-[#F5F1EB] dark:bg-slate-700 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-[#C4943A]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-blue-50 text-blue-600 font-semibold uppercase">{a.entityType}</span>
                  <span className="text-[9px] text-warm-400">{a.action.replace(/_/g, " ")}</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300">{a.details}</p>
                <div className="flex items-center gap-3 mt-1 text-[10px] text-warm-400">
                  <span className="font-medium text-slate-600 dark:text-slate-300">{a.performedByName || "System"}</span>
                  <span>{new Date(a.createdAt).toLocaleString("en-ZA")}</span>
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="glass-card p-8 text-center dark:bg-slate-800 dark:border-slate-700">
            <Activity className="w-8 h-8 text-warm-300 mx-auto mb-2" />
            <p className="text-sm text-slate-600 dark:text-slate-300">No activity found</p>
          </div>
        )}
      </div>
    </div>
  );
}
