import { useState } from "react";
import { Package, Plus, Search, X, AlertTriangle, CheckCircle } from "lucide-react";

const INITIAL_ITEMS = [
  { id: 1, name: "Laptops - Dell Latitude", category: "IT Equipment", qty: 15, min: 10, location: "Main Office", status: "ok" },
  { id: 2, name: "Printer Cartridges HP", category: "Consumables", qty: 8, min: 15, location: "Storage A", status: "low" },
  { id: 3, name: "Office Chairs", category: "Furniture", qty: 24, min: 20, location: "Main Office", status: "ok" },
  { id: 4, name: "Barcode Scanners", category: "Field Equipment", qty: 6, min: 8, location: "Field Kit", status: "low" },
  { id: 5, name: "Safety Vests", category: "Safety", qty: 30, min: 20, location: "Storage B", status: "ok" },
  { id: 6, name: "Network Cables Cat6", category: "IT Equipment", qty: 45, min: 20, location: "IT Storage", status: "ok" },
  { id: 7, name: "A4 Paper Boxes", category: "Consumables", qty: 12, min: 25, location: "Storage A", status: "low" },
  { id: 8, name: "Inspection Tablets", category: "Field Equipment", qty: 4, min: 6, location: "Field Kit", status: "low" },
];

export default function InventoryPage() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", category: "", qty: "", min: "", location: "" });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseInt(form.qty), min = parseInt(form.min);
    setItems(prev => [{ id: Date.now(), ...form, qty, min, status: qty < min ? "low" : "ok" }, ...prev]);
    setShowForm(false);
    setForm({ name: "", category: "", qty: "", min: "", location: "" });
  };

  const filtered = items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-5 max-w-[1200px]">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div><h1 className="text-lg font-bold text-slate-900 dark:text-white">Inventory</h1><p className="text-xs text-slate-400">{items.length} items tracked</p></div>
        <button onClick={() => setShowForm(!showForm)} className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#1B2D4F] to-[#2B4D7F] text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-900/20">{showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />} {showForm ? "Cancel" : "Add Item"}</button>
      </div>
      {showForm && (
        <form onSubmit={handleCreate} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 space-y-3">
          <div className="grid grid-cols-5 gap-3">
            <input required placeholder="Item name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white col-span-2" />
            <input required placeholder="Category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input required type="number" placeholder="Qty" value={form.qty} onChange={e => setForm({...form, qty: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input required type="number" placeholder="Min" value={form.min} onChange={e => setForm({...form, min: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <input required placeholder="Location" value={form.location} onChange={e => setForm({...form, location: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white col-span-2" />
          </div>
          <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-600">Add Item</button>
        </form>
      )}
      <div className="relative max-w-xs">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input type="text" placeholder="Search inventory..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs dark:text-white" />
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-3">
        {filtered.map(item => (
          <div key={item.id} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4">
            <div className="flex items-start justify-between mb-2">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.status === "low" ? "bg-red-50" : "bg-emerald-50"}`}>
                {item.status === "low" ? <AlertTriangle className="w-4 h-4 text-red-500" /> : <CheckCircle className="w-4 h-4 text-emerald-500" />}
              </div>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${item.status === "low" ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600"}`}>{item.status === "low" ? "Low Stock" : "OK"}</span>
            </div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-0.5">{item.name}</h4>
            <p className="text-[10px] text-slate-400 mb-2">{item.category} &middot; {item.location}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{item.qty} units</span>
              <span className="text-[10px] text-slate-400">Min: {item.min}</span>
            </div>
            <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full mt-1.5 overflow-hidden">
              <div className={`h-full rounded-full ${item.status === "low" ? "bg-red-400" : "bg-emerald-400"}`} style={{ width: `${Math.min((item.qty / item.min) * 100, 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
