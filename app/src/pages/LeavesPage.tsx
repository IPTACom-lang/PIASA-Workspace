import { useState } from "react";
import { Calendar, Plus, Clock, CheckCircle, XCircle, Hourglass, X } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";
import { addActivity } from "@/lib/localData";

const LEAVE_BALANCE = [
  { type: "Annual Leave", total: 21, used: 8, remaining: 13, color: "bg-blue-500" },
  { type: "Sick Leave", total: 10, used: 3, remaining: 7, color: "bg-red-500" },
  { type: "Study Leave", total: 5, used: 0, remaining: 5, color: "bg-purple-500" },
  { type: "Family Responsibility", total: 3, used: 1, remaining: 2, color: "bg-amber-500" },
];

const STATUS_CONFIG: Record<string, { bg: string; text: string; icon: typeof CheckCircle }> = {
  approved: { bg: "bg-emerald-50", text: "text-emerald-600", icon: CheckCircle },
  rejected: { bg: "bg-red-50", text: "text-red-600", icon: XCircle },
  pending: { bg: "bg-amber-50", text: "text-amber-600", icon: Hourglass },
};

export default function LeavesPage() {
  const [leaves, setLeaves] = useDataStore<any[]>("leaves");
  const [staff] = useDataStore<any[]>("staff");
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: "Annual Leave", staffId: "", startDate: "", endDate: "", reason: "" });

  const user = JSON.parse(localStorage.getItem("piasa_staff") || "{}");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const start = new Date(form.startDate);
    const end = new Date(form.endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    const newLeave = {
      id: Date.now(),
      staffId: parseInt(form.staffId),
      type: form.type,
      startDate: form.startDate,
      endDate: form.endDate,
      days,
      reason: form.reason,
      status: "pending",
      approvedBy: null,
    };
    setLeaves(prev => [newLeave, ...prev]);
    addActivity("LEAVE_REQUESTED", "leave", `${form.type} request for ${days} days`);
    setShowForm(false);
    setForm({ type: "Annual Leave", staffId: "", startDate: "", endDate: "", reason: "" });
  };

  const handleAction = (id: number, action: "approved" | "rejected") => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, status: action, approvedBy: action === "approved" ? user.name : null } : l));
    addActivity(action === "approved" ? "LEAVE_APPROVED" : "LEAVE_REJECTED", "leave", `Leave ${action}`);
  };

  const filtered = leaves.filter(l => filter === "all" ? true : l.status === filter);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Leave Management</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">{leaves.length} leave records</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="px-3 py-2 rounded-xl bg-[#1B2D4F] text-white text-xs font-medium flex items-center gap-2 hover:bg-[#243B5D]">
          {showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {showForm ? "Cancel" : "Request Leave"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Submit Leave Request</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white">
              <option>Annual Leave</option>
              <option>Sick Leave</option>
              <option>Study Leave</option>
              <option>Family Responsibility</option>
            </select>
            <select required value={form.staffId} onChange={e => setForm({...form, staffId: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white">
              <option value="">Select staff...</option>
              {staff.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <input type="date" required value={form.startDate} onChange={e => setForm({...form, startDate: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input type="date" required value={form.endDate} onChange={e => setForm({...form, endDate: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input type="text" required placeholder="Reason" value={form.reason} onChange={e => setForm({...form, reason: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white col-span-full" />
          </div>
          <button type="submit" className="px-4 py-2 rounded-lg bg-[#1B2D4F] text-white text-xs font-medium hover:bg-[#243B5D]">Submit Request</button>
        </form>
      )}

      {/* Leave Balance */}
      <div className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Leave Balance</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {LEAVE_BALANCE.map(lb => {
            const pct = ((lb.total - lb.remaining) / lb.total) * 100;
            return (
              <div key={lb.type} className="p-3 bg-[#F5F1EB] dark:bg-slate-700/50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-warm-500 dark:text-slate-400">{lb.type}</span>
                  <span className="text-[10px] font-bold text-slate-700 dark:text-slate-200">{lb.remaining} left</span>
                </div>
                <p className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">{lb.remaining}<span className="text-[10px] text-warm-400 font-normal">/{lb.total} days</span></p>
                <div className="h-1.5 bg-warm-200 dark:bg-slate-600 rounded-full overflow-hidden">
                  <div className={`h-full ${lb.color} rounded-full`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700 w-fit">
        {["all", "pending", "approved", "rejected"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${filter === f ? "bg-[#1B2D4F] text-white" : "text-warm-500 hover:text-slate-700"}`}>
            {f === "all" ? `All (${leaves.length})` : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map(leave => {
          const staffMember = staff.find((s: any) => s.id === leave.staffId);
          const status = STATUS_CONFIG[leave.status] || STATUS_CONFIG.pending;
          const StatusIcon = status.icon;
          return (
            <div key={leave.id} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-[#D4A853]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{leave.type}</h3>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${status.bg} ${status.text} flex items-center gap-1`}>
                    <StatusIcon className="w-3 h-3" /> {leave.status}
                  </span>
                </div>
                <p className="text-[11px] text-warm-500 dark:text-slate-400 mb-1">{leave.reason}</p>
                <div className="flex items-center gap-3 text-[10px] text-warm-400">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {leave.days} day{leave.days > 1 ? "s" : ""}</span>
                  <span>{new Date(leave.startDate).toLocaleDateString("en-ZA")} - {new Date(leave.endDate).toLocaleDateString("en-ZA")}</span>
                  {staffMember && <span className="font-medium text-slate-600 dark:text-slate-300">{staffMember.name}</span>}
                </div>
                {leave.approvedBy && <p className="text-[9px] text-warm-400 mt-1">Approved by: {leave.approvedBy}</p>}
              </div>
              {leave.status === "pending" && (
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => handleAction(leave.id, "approved")} className="p-2 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100" title="Approve">
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleAction(leave.id, "rejected")} className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100" title="Reject">
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="glass-card p-8 text-center dark:bg-slate-800 dark:border-slate-700">
            <Calendar className="w-8 h-8 text-warm-300 mx-auto mb-2" />
            <p className="text-sm text-slate-600 dark:text-slate-300">No leave requests found</p>
          </div>
        )}
      </div>
    </div>
  );
}
