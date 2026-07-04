import { useState } from "react";
import { CheckCircle, XCircle, Clock, FileText, AlertTriangle, UserCheck, ChevronRight, Plus, X, Search } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";
import { LOCAL_STAFF, addActivity } from "@/lib/localData";

const STATUS_CONFIG: Record<string, { bg: string; text: string; icon: typeof CheckCircle }> = {
  approved: { bg: "bg-emerald-50", text: "text-emerald-600", icon: CheckCircle },
  rejected: { bg: "bg-red-50", text: "text-red-600", icon: XCircle },
  pending: { bg: "bg-amber-50", text: "text-amber-600", icon: Clock },
};

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useDataStore<any[]>("approvals");
  const [filter, setFilter] = useState("pending");
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ type: "Leave Request", requester: "", department: "", amount: "", description: "", urgency: "normal" });

  const handleAction = (id: number, action: "approved" | "rejected") => {
    const approval = approvals.find(a => a.id === id);
    setApprovals(prev => prev.map(a => a.id === id ? { ...a, status: action } : a));
    addActivity(action === "approved" ? "APPROVAL_APPROVED" : "APPROVAL_REJECTED", "approval",
      `${action === "approved" ? "Approved" : "Rejected"}: ${approval?.type} from ${approval?.requester}`, id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newApproval = {
      id: Date.now(),
      ...form,
      amount: form.amount ? parseFloat(form.amount) : null,
      submitted: new Date().toISOString().split("T")[0],
      status: "pending",
    };
    setApprovals(prev => [newApproval, ...prev]);
    addActivity("APPROVAL_CREATED", "approval", `New ${form.type} from ${form.requester}`);
    setShowForm(false);
    setForm({ type: "Leave Request", requester: "", department: "", amount: "", description: "", urgency: "normal" });
  };

  const filtered = approvals.filter(a => {
    const matchesSearch = a.requester.toLowerCase().includes(search.toLowerCase()) || a.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" ? true : a.status === filter;
    return matchesSearch && matchesFilter;
  });

  const pendingCount = approvals.filter(a => a.status === "pending").length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Approvals</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">{pendingCount} requests awaiting your review</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="px-3 py-2 rounded-xl bg-[#1B2D4F] text-white text-xs font-medium flex items-center gap-2 hover:bg-[#243B5D] transition-colors">
          {showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {showForm ? "Cancel" : "New Request"}
        </button>
      </div>

      {/* New Approval Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Submit New Request</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white">
              <option>Leave Request</option>
              <option>Expense Claim</option>
              <option>Purchase Order</option>
              <option>Training Budget</option>
              <option>Vendor Contract</option>
              <option>Overtime Approval</option>
            </select>
            <input type="text" placeholder="Requester name" required value={form.requester} onChange={e => setForm({...form, requester: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input type="text" placeholder="Department" required value={form.department} onChange={e => setForm({...form, department: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input type="number" placeholder="Amount (R)" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <select value={form.urgency} onChange={e => setForm({...form, urgency: e.target.value})} className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white">
              <option value="normal">Normal</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
            <input type="text" placeholder="Description" required value={form.description} onChange={e => setForm({...form, description: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white col-span-full md:col-span-1" />
          </div>
          <button type="submit" className="px-4 py-2 rounded-lg bg-emerald-500 text-white text-xs font-medium hover:bg-emerald-600 transition-colors">
            Submit Request
          </button>
        </form>
      )}

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative max-w-xs">
          <Search className="w-3.5 h-3.5 text-warm-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search approvals..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
        </div>
        <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700">
          {["all", "pending", "approved", "rejected"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${filter === f ? "bg-[#1B2D4F] text-white" : "text-warm-500 hover:text-slate-700"}`}>
              {f === "all" ? `All (${approvals.length})` : f === "pending" ? `Pending (${pendingCount})` : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="space-y-2">
        {filtered.map(req => {
          const status = STATUS_CONFIG[req.status] || STATUS_CONFIG.pending;
          const StatusIcon = status.icon;
          return (
            <div key={req.id} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 flex items-start gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${req.urgency === "critical" ? "bg-red-50" : req.urgency === "high" ? "bg-amber-50" : "bg-blue-50"}`}>
                {req.type === "Leave Request" ? <Clock className={`w-5 h-5 ${req.urgency === "critical" ? "text-red-500" : req.urgency === "high" ? "text-amber-500" : "text-blue-500"}`} />
                  : req.type === "Expense Claim" || req.type === "Purchase Order" ? <FileText className={`w-5 h-5 ${req.urgency === "critical" ? "text-red-500" : req.urgency === "high" ? "text-amber-500" : "text-blue-500"}`} />
                  : <UserCheck className={`w-5 h-5 ${req.urgency === "critical" ? "text-red-500" : req.urgency === "high" ? "text-amber-500" : "text-blue-500"}`} />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{req.type}</h3>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${status.bg} ${status.text} flex items-center gap-1`}>
                    <StatusIcon className="w-3 h-3" /> {req.status}
                  </span>
                  {req.urgency === "critical" && <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-red-50 text-red-600 font-semibold flex items-center gap-1"><AlertTriangle className="w-2.5 h-2.5" /> Urgent</span>}
                </div>
                <p className="text-[11px] text-warm-500 dark:text-slate-400 mb-1">{req.description}</p>
                <div className="flex items-center gap-3 text-[10px] text-warm-400">
                  <span>From: <span className="font-medium text-slate-600 dark:text-slate-300">{req.requester}</span></span>
                  <span>{req.department}</span>
                  {req.amount && <span className="font-medium text-slate-700 dark:text-slate-200">R{Number(req.amount).toLocaleString()}</span>}
                  <span>Submitted: {new Date(req.submitted).toLocaleDateString("en-ZA")}</span>
                </div>
              </div>
              {req.status === "pending" ? (
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => handleAction(req.id, "approved")} className="p-2 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors" title="Approve">
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleAction(req.id, "rejected")} className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors" title="Reject">
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <ChevronRight className="w-4 h-4 text-warm-300 shrink-0" />
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="glass-card p-8 text-center dark:bg-slate-800 dark:border-slate-700">
            <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
            <p className="text-sm text-slate-600 dark:text-slate-300">No {filter} approvals found</p>
          </div>
        )}
      </div>
    </div>
  );
}
