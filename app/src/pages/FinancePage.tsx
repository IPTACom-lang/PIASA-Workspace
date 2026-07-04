import { useState } from "react";
import { Wallet, DollarSign, TrendingUp, TrendingDown, FileText, Download, Plus, X, CheckCircle, AlertTriangle } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";
import { addActivity } from "@/lib/localData";

const INVOICES = [
  { id: 1, client: "Department of Trade", amount: 450000, status: "paid", date: "2024-06-15", due: "2024-07-15" },
  { id: 2, client: "SARS Compliance", amount: 125000, status: "pending", date: "2024-06-20", due: "2024-07-20" },
  { id: 3, client: "Nedbank Partnership", amount: 280000, status: "paid", date: "2024-06-10", due: "2024-07-10" },
  { id: 4, client: "Tech Solutions Ltd", amount: 85000, status: "overdue", date: "2024-05-28", due: "2024-06-28" },
  { id: 5, client: "Insurance Broker", amount: 195000, status: "pending", date: "2024-06-25", due: "2024-07-25" },
];

export default function FinancePage() {
  const [invoices, setInvoices] = useState(INVOICES);
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ client: "", amount: "", due: "" });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setInvoices(prev => [{ id: Date.now(), client: form.client, amount: parseFloat(form.amount), status: "pending", date: new Date().toISOString().split("T")[0], due: form.due }, ...prev]);
    addActivity("INVOICE_CREATED", "finance", `Invoice for ${form.client}: R${form.amount}`);
    setShowForm(false);
    setForm({ client: "", amount: "", due: "" });
  };

  const totalRevenue = invoices.filter(i => i.status === "paid").reduce((a, b) => a + b.amount, 0);
  const pending = invoices.filter(i => i.status === "pending").reduce((a, b) => a + b.amount, 0);
  const overdue = invoices.filter(i => i.status === "overdue").reduce((a, b) => a + b.amount, 0);

  const filtered = invoices.filter(i => filter === "all" || i.status === filter);

  return (
    <div className="space-y-5 max-w-[1200px]">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Finance Center</h1>
          <p className="text-xs text-slate-400">Financial management and reporting</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#1B2D4F] to-[#2B4D7F] text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-900/20">
          {showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />} {showForm ? "Cancel" : "New Invoice"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Create Invoice</h3>
          <div className="grid grid-cols-3 gap-3">
            <input required placeholder="Client name" value={form.client} onChange={e => setForm({...form, client: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input required type="number" placeholder="Amount (R)" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input required type="date" value={form.due} onChange={e => setForm({...form, due: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
          </div>
          <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-600">Create Invoice</button>
        </form>
      )}

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4">
          <div className="flex items-center gap-2 mb-1"><DollarSign className="w-4 h-4 text-emerald-500" /><span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Revenue</span></div>
          <p className="text-xl font-bold text-slate-900 dark:text-white">R{totalRevenue.toLocaleString()}</p>
        </div>
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4">
          <div className="flex items-center gap-2 mb-1"><TrendingUp className="w-4 h-4 text-amber-500" /><span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Pending</span></div>
          <p className="text-xl font-bold text-slate-900 dark:text-white">R{pending.toLocaleString()}</p>
        </div>
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4">
          <div className="flex items-center gap-2 mb-1"><TrendingDown className="w-4 h-4 text-red-500" /><span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Overdue</span></div>
          <p className="text-xl font-bold text-slate-900 dark:text-white">R{overdue.toLocaleString()}</p>
        </div>
      </div>

      <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-fit">
        {["all", "paid", "pending", "overdue"].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${filter === f ? "bg-[#1B2D4F] text-white" : "text-slate-400 hover:text-slate-600"}`}>{f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}</button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map(inv => (
          <div key={inv.id} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${inv.status === "paid" ? "bg-emerald-50" : inv.status === "overdue" ? "bg-red-50" : "bg-amber-50"}`}>
              <FileText className={`w-5 h-5 ${inv.status === "paid" ? "text-emerald-500" : inv.status === "overdue" ? "text-red-500" : "text-amber-500"}`} />
            </div>
            <div className="flex-1"><p className="text-sm font-semibold text-slate-900 dark:text-white">{inv.client}</p><p className="text-[10px] text-slate-400">Due: {new Date(inv.due).toLocaleDateString("en-ZA")}</p></div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">R{inv.amount.toLocaleString()}</p>
            <span className={`text-[10px] px-2 py-1 rounded-full font-semibold ${inv.status === "paid" ? "bg-emerald-50 text-emerald-600" : inv.status === "overdue" ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"}`}>{inv.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
