import { useState } from "react";
import { ShoppingCart, Truck, Package, CheckCircle, XCircle, Clock, Plus, X } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";

const INITIAL_ORDERS = [
  { id: 1, vendor: "TechWorld SA", item: "Server Equipment", quantity: 5, total: 85000, status: "pending", date: "2024-06-28" },
  { id: 2, vendor: "OfficeMax", item: "Office Furniture", quantity: 12, total: 45000, status: "approved", date: "2024-06-25" },
  { id: 3, vendor: "Cisco Systems", item: "Network Switches", quantity: 3, total: 125000, status: "delivered", date: "2024-06-20" },
  { id: 4, vendor: "Dell SA", item: "Laptops (15 units)", quantity: 15, total: 195000, status: "pending", date: "2024-06-29" },
  { id: 5, vendor: "SecureIT", item: "Security Cameras", quantity: 8, total: 32000, status: "approved", date: "2024-06-27" },
];

export default function ProcurementPage() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ vendor: "", item: "", quantity: "", total: "" });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setOrders(prev => [{ id: Date.now(), vendor: form.vendor, item: form.item, quantity: parseInt(form.quantity), total: parseFloat(form.total), status: "pending", date: new Date().toISOString().split("T")[0] }, ...prev]);
    setShowForm(false);
    setForm({ vendor: "", item: "", quantity: "", total: "" });
  };

  const handleAction = (id: number, action: "approved" | "rejected") => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: action } : o));
  };

  const filtered = orders.filter(o => filter === "all" || o.status === filter);

  return (
    <div className="space-y-5 max-w-[1200px]">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div><h1 className="text-lg font-bold text-slate-900 dark:text-white">Procurement</h1><p className="text-xs text-slate-400">Purchase orders and vendor management</p></div>
        <button onClick={() => setShowForm(!showForm)} className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#1B2D4F] to-[#2B4D7F] text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-900/20">{showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />} {showForm ? "Cancel" : "New Order"}</button>
      </div>
      {showForm && (
        <form onSubmit={handleCreate} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 space-y-3">
          <div className="grid grid-cols-4 gap-3">
            <input required placeholder="Vendor" value={form.vendor} onChange={e => setForm({...form, vendor: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input required placeholder="Item" value={form.item} onChange={e => setForm({...form, item: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input required type="number" placeholder="Qty" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input required type="number" placeholder="Total (R)" value={form.total} onChange={e => setForm({...form, total: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
          </div>
          <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-600">Submit Order</button>
        </form>
      )}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 text-center"><ShoppingCart className="w-5 h-5 text-blue-500 mx-auto mb-1" /><p className="text-lg font-bold text-slate-900 dark:text-white">{orders.length}</p><p className="text-[10px] text-slate-400">Total Orders</p></div>
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 text-center"><Clock className="w-5 h-5 text-amber-500 mx-auto mb-1" /><p className="text-lg font-bold text-slate-900 dark:text-white">{orders.filter(o => o.status === "pending").length}</p><p className="text-[10px] text-slate-400">Pending</p></div>
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 text-center"><CheckCircle className="w-5 h-5 text-emerald-500 mx-auto mb-1" /><p className="text-lg font-bold text-slate-900 dark:text-white">R{orders.filter(o => o.status === "approved").reduce((a, b) => a + b.total, 0).toLocaleString()}</p><p className="text-[10px] text-slate-400">Approved Value</p></div>
      </div>
      <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-fit">
        {["all", "pending", "approved", "delivered", "rejected"].map(f => <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${filter === f ? "bg-[#1B2D4F] text-white" : "text-slate-400 hover:text-slate-600"}`}>{f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}</button>)}
      </div>
      <div className="space-y-2">
        {filtered.map(o => (
          <div key={o.id} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${o.status === "approved" || o.status === "delivered" ? "bg-emerald-50" : o.status === "pending" ? "bg-amber-50" : "bg-red-50"}`}><Truck className={`w-5 h-5 ${o.status === "approved" || o.status === "delivered" ? "text-emerald-500" : o.status === "pending" ? "text-amber-500" : "text-red-500"}`} /></div>
            <div className="flex-1"><p className="text-sm font-semibold text-slate-900 dark:text-white">{o.item}</p><p className="text-[10px] text-slate-400">{o.vendor} &middot; Qty: {o.quantity}</p></div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">R{o.total.toLocaleString()}</p>
            <span className={`text-[10px] px-2 py-1 rounded-full font-semibold ${o.status === "approved" || o.status === "delivered" ? "bg-emerald-50 text-emerald-600" : o.status === "pending" ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"}`}>{o.status}</span>
            {o.status === "pending" && <div className="flex gap-1"><button onClick={() => handleAction(o.id, "approved")} className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100"><CheckCircle className="w-3.5 h-3.5" /></button><button onClick={() => handleAction(o.id, "rejected")} className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"><XCircle className="w-3.5 h-3.5" /></button></div>}
          </div>
        ))}
      </div>
    </div>
  );
}
