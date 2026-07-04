import { useState } from "react";
import { TicketCheck, Plus, Search, Filter, X, ChevronDown, Crown, AlertTriangle, Clock, CheckCircle } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";
import { getStaffName, addActivity } from "@/lib/localData";

const STATUS_STYLES: Record<string, { bg: string; text: string }> = {
  new: { bg: "bg-slate-100", text: "text-slate-600" },
  triaging: { bg: "bg-purple-50", text: "text-purple-600" },
  assigned: { bg: "bg-blue-50", text: "text-blue-600" },
  in_progress: { bg: "bg-amber-50", text: "text-amber-600" },
  escalated: { bg: "bg-red-50", text: "text-red-600" },
  pending_review: { bg: "bg-orange-50", text: "text-orange-600" },
  resolved: { bg: "bg-emerald-50", text: "text-emerald-600" },
  closed: { bg: "bg-gray-50", text: "text-gray-600" },
};

const PRIORITY_ICONS: Record<string, typeof AlertTriangle> = {
  critical: AlertTriangle,
  high: AlertTriangle,
  medium: Clock,
  low: CheckCircle,
};

export default function TicketsPage() {
  const [tickets, setTickets] = useDataStore<any[]>("tickets");
  const [staff] = useDataStore<any[]>("staff");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [expandedTicket, setExpandedTicket] = useState<number | null>(null);
  const [form, setForm] = useState({
    productName: "", brand: "", category: "Technical", storeName: "", location: "",
    description: "", priority: "medium",
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newTicket = {
      id: Date.now(),
      reference: `INC-2024-${100 + tickets.length}`,
      ...form,
      status: "new",
      isVipEscalated: "no",
      assignedTo: null,
      createdAt: new Date().toISOString(),
    };
    setTickets(prev => [newTicket, ...prev]);
    addActivity("TICKET_CREATED", "ticket", `New ticket: ${newTicket.reference} - ${form.productName}`);
    setShowForm(false);
    setForm({ productName: "", brand: "", category: "Technical", storeName: "", location: "", description: "", priority: "medium" });
  };

  const handleAssign = (ticketId: number, staffId: number | null) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, assignedTo: staffId, status: staffId ? "assigned" : t.status } : t));
    const staffName = getStaffName(staffId);
    addActivity("TICKET_ASSIGNED", "ticket", `Assigned to ${staffName || "Unassigned"}`, ticketId);
  };

  const handleStatusChange = (ticketId: number, newStatus: string) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, status: newStatus } : t));
    addActivity("STATUS_CHANGED", "ticket", `Status changed to ${newStatus}`, ticketId);
  };

  const handleEscalate = (ticketId: number) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, isVipEscalated: "yes", priority: "critical", status: "escalated" } : t));
    addActivity("VIP_ESCALATED", "ticket", "Ticket escalated to VIP", ticketId);
  };

  const filtered = tickets.filter(t => {
    const matchesSearch = (t.productName + t.reference + t.location).toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Tickets</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">{tickets.length} tickets in the system</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="px-3 py-2 rounded-xl bg-[#1B2D4F] text-white text-xs font-medium flex items-center gap-2 hover:bg-[#243B5D] transition-colors">
          {showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {showForm ? "Cancel" : "New Ticket"}
        </button>
      </div>

      {/* Create Form */}
      {showForm && (
        <form onSubmit={handleCreate} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Create New Ticket</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <input required placeholder="Product Name" value={form.productName} onChange={e => setForm({...form, productName: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input required placeholder="Brand" value={form.brand} onChange={e => setForm({...form, brand: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white">
              {["Technical", "Software", "Hardware", "Network", "HR", "General"].map(c => <option key={c}>{c}</option>)}
            </select>
            <input required placeholder="Store Name" value={form.storeName} onChange={e => setForm({...form, storeName: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input required placeholder="Location" value={form.location} onChange={e => setForm({...form, location: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
            <input required placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white col-span-full" />
          </div>
          <button type="submit" className="px-4 py-2 rounded-lg bg-[#1B2D4F] text-white text-xs font-medium hover:bg-[#243B5D]">
            Create Ticket
          </button>
        </form>
      )}

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative max-w-xs">
          <Search className="w-3.5 h-3.5 text-warm-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search tickets..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs dark:text-white" />
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          {["all", "new", "assigned", "in_progress", "escalated", "resolved"].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-colors ${statusFilter === s ? "bg-[#1B2D4F] text-white" : "bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700 text-warm-500"}`}>
              {s === "all" ? "All" : s.replace(/_/g, " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Ticket List */}
      <div className="space-y-2">
        {filtered.map(ticket => {
          const status = STATUS_STYLES[ticket.status] || STATUS_STYLES.new;
          const isExpanded = expandedTicket === ticket.id;
          const assigned = staff.find((s: any) => s.id === ticket.assignedTo);
          return (
            <div key={ticket.id} className="glass-card dark:bg-slate-800 dark:border-slate-700 overflow-hidden">
              <div className="p-4 flex items-start gap-3 cursor-pointer" onClick={() => setExpandedTicket(isExpanded ? null : ticket.id)}>
                <div className="shrink-0 mt-0.5">
                  {ticket.isVipEscalated === "yes" ? <Crown className="w-4 h-4 text-amber-500" /> :
                   ticket.priority === "critical" ? <AlertTriangle className="w-4 h-4 text-red-500" /> :
                   <TicketCheck className="w-4 h-4 text-blue-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-mono text-warm-400">{ticket.reference}</span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${status.bg} ${status.text}`}>{ticket.status.replace(/_/g, " ")}</span>
                    {ticket.isVipEscalated === "yes" && <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-600 font-semibold flex items-center gap-1"><Crown className="w-2.5 h-2.5" /> VIP</span>}
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${ticket.priority === "critical" ? "bg-red-50 text-red-600" : ticket.priority === "high" ? "bg-orange-50 text-orange-600" : "bg-blue-50 text-blue-600"}`}>{ticket.priority}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{ticket.productName}</h3>
                  <p className="text-[11px] text-warm-500 dark:text-slate-400">{ticket.storeName} &middot; {ticket.location}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[10px] text-warm-400">{new Date(ticket.createdAt).toLocaleDateString("en-ZA")}</p>
                  {assigned && (
                    <div className="flex items-center gap-1 mt-1 justify-end">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] flex items-center justify-center">
                        <span className="text-white text-[6px] font-bold">{assigned.name[0]}</span>
                      </div>
                      <span className="text-[9px] text-warm-500">{assigned.name.split(" ")[0]}</span>
                    </div>
                  )}
                  <ChevronDown className={`w-4 h-4 text-warm-400 transition-transform mt-1 ml-auto ${isExpanded ? "rotate-180" : ""}`} />
                </div>
              </div>

              {/* Expanded actions */}
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-warm-100 dark:border-slate-700 pt-3 space-y-3">
                  <p className="text-xs text-slate-700 dark:text-slate-300">{ticket.description}</p>

                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] text-warm-400 font-medium">Assign to:</span>
                    <select
                      value={ticket.assignedTo || ""}
                      onChange={e => handleAssign(ticket.id, e.target.value ? parseInt(e.target.value) : null)}
                      className="text-[10px] px-2 py-1 rounded border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white"
                    >
                      <option value="">Unassigned</option>
                      {staff.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>

                    <span className="text-[10px] text-warm-400 font-medium ml-2">Status:</span>
                    <select
                      value={ticket.status}
                      onChange={e => handleStatusChange(ticket.id, e.target.value)}
                      className="text-[10px] px-2 py-1 rounded border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white"
                    >
                      {["new", "triaging", "assigned", "in_progress", "pending_review", "resolved", "closed", "escalated"].map(s => (
                        <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
                      ))}
                    </select>

                    {ticket.isVipEscalated !== "yes" && (
                      <button onClick={() => handleEscalate(ticket.id)}
                        className="text-[10px] px-2 py-1 rounded bg-amber-50 text-amber-600 font-semibold flex items-center gap-1 hover:bg-amber-100 transition-colors">
                        <Crown className="w-3 h-3" /> Escalate
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="glass-card p-8 text-center dark:bg-slate-800 dark:border-slate-700">
            <TicketCheck className="w-8 h-8 text-warm-300 mx-auto mb-2" />
            <p className="text-sm text-slate-600 dark:text-slate-300">No tickets found</p>
          </div>
        )}
      </div>
    </div>
  );
}
