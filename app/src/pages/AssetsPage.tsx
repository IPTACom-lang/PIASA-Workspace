import { useState } from "react";
import { Package, Search, Monitor, Smartphone, Car, Wrench, CheckCircle, AlertTriangle, XCircle } from "lucide-react";

const ASSETS = [
  { id: "LAPTOP-001", name: "Dell Latitude 7430", category: "Laptops", assignedTo: "Tumelo Morosi", department: "Technology", status: "active", purchaseDate: "2023-01-15", warranty: "2026-01-15", condition: "Good" },
  { id: "LAPTOP-002", name: "MacBook Pro 16\"", category: "Laptops", assignedTo: "Thabo Masenya", department: "Executive", status: "active", purchaseDate: "2023-03-10", warranty: "2026-03-10", condition: "Excellent" },
  { id: "PHONE-001", name: "iPhone 15 Pro", category: "Mobile", assignedTo: "Samuel Mabitsela", department: "Field Operations", status: "active", purchaseDate: "2024-01-20", warranty: "2026-01-20", condition: "Good" },
  { id: "VEH-001", name: "Toyota Hilux GD6", category: "Vehicles", assignedTo: "Field Operations", department: "Field Operations", status: "active", purchaseDate: "2022-06-01", warranty: "N/A", condition: "Fair" },
  { id: "MON-001", name: "Samsung 27\" Monitor", category: "Peripherals", assignedTo: "Linda Kuna", department: "Administration", status: "active", purchaseDate: "2023-08-15", warranty: "2026-08-15", condition: "Excellent" },
  { id: "TOOL-001", name: "Barcode Scanner Kit", category: "Equipment", assignedTo: "Samuel Mabitsela", department: "Field Operations", status: "maintenance", purchaseDate: "2023-05-20", warranty: "2025-05-20", condition: "Needs Repair" },
  { id: "VEH-002", name: "VW Polo Sedan", category: "Vehicles", assignedTo: "Compliance", department: "Compliance", status: "active", purchaseDate: "2023-02-01", warranty: "N/A", condition: "Good" },
  { id: "PHONE-002", name: "Samsung Galaxy S24", category: "Mobile", assignedTo: "William Mathaba", department: "Compliance", status: "active", purchaseDate: "2024-02-10", warranty: "2026-02-10", condition: "Excellent" },
  { id: "LAPTOP-003", name: "HP EliteBook 840", category: "Laptops", assignedTo: "Tshepo Maake", department: "Marketing", status: "active", purchaseDate: "2023-04-12", warranty: "2026-04-12", condition: "Good" },
  { id: "TOOL-002", name: "Testing Equipment Set", category: "Equipment", assignedTo: "Mokoto Monnye", department: "Finance", status: "inactive", purchaseDate: "2022-11-01", warranty: "Expired", condition: "Retired" },
];

const CATEGORIES = ["All", "Laptops", "Mobile", "Vehicles", "Peripherals", "Equipment"];

const STATUS_CONFIG: Record<string, { bg: string; text: string; icon: typeof CheckCircle }> = {
  active: { bg: "bg-emerald-50", text: "text-emerald-600", icon: CheckCircle },
  maintenance: { bg: "bg-amber-50", text: "text-amber-600", icon: AlertTriangle },
  inactive: { bg: "bg-red-50", text: "text-red-600", icon: XCircle },
};

const CATEGORY_ICONS: Record<string, typeof Monitor> = {
  Laptops: Monitor,
  Mobile: Smartphone,
  Vehicles: Car,
  Peripherals: Monitor,
  Equipment: Wrench,
};

export default function AssetsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = ASSETS.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase()) || a.assignedTo.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || a.category === category;
    return matchesSearch && matchesCategory;
  });

  // Summary stats
  const totalAssets = ASSETS.length;
  const activeAssets = ASSETS.filter(a => a.status === "active").length;
  const inMaintenance = ASSETS.filter(a => a.status === "maintenance").length;
  const totalValue = 1250000; // Mock total value

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Assets</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">{totalAssets} registered company assets</p>
        </div>
        <button className="px-3 py-2 rounded-xl bg-[#1B2D4F] text-white text-xs font-medium flex items-center gap-2 hover:bg-[#243B5D] transition-colors">
          <Package className="w-3.5 h-3.5" /> Register Asset
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="glass-card p-3 dark:bg-slate-800 dark:border-slate-700 text-center">
          <Package className="w-5 h-5 text-[#C4943A] mx-auto mb-1" />
          <p className="text-lg font-bold text-slate-900 dark:text-white">{totalAssets}</p>
          <p className="text-[10px] text-warm-400">Total Assets</p>
        </div>
        <div className="glass-card p-3 dark:bg-slate-800 dark:border-slate-700 text-center">
          <CheckCircle className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-slate-900 dark:text-white">{activeAssets}</p>
          <p className="text-[10px] text-warm-400">Active</p>
        </div>
        <div className="glass-card p-3 dark:bg-slate-800 dark:border-slate-700 text-center">
          <AlertTriangle className="w-5 h-5 text-amber-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-slate-900 dark:text-white">{inMaintenance}</p>
          <p className="text-[10px] text-warm-400">In Maintenance</p>
        </div>
        <div className="glass-card p-3 dark:bg-slate-800 dark:border-slate-700 text-center">
          <p className="text-lg font-bold text-slate-900 dark:text-white">R{(totalValue / 1000000).toFixed(1)}M</p>
          <p className="text-[10px] text-warm-400">Total Value</p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-3.5 h-3.5 text-warm-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search assets..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-colors ${category === c ? "bg-[#1B2D4F] text-white" : "bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700 text-warm-500"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Asset Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
        {filtered.map(asset => {
          const status = STATUS_CONFIG[asset.status] || STATUS_CONFIG.active;
          const StatusIcon = status.icon;
          const CatIcon = CATEGORY_ICONS[asset.category] || Package;
          return (
            <div key={asset.id} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#F5F1EB] dark:bg-slate-700 flex items-center justify-center">
                    <CatIcon className="w-4 h-4 text-[#C4943A]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{asset.name}</h3>
                    <span className="text-[9px] text-warm-400 font-mono">{asset.id}</span>
                  </div>
                </div>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${status.bg} ${status.text} flex items-center gap-1`}>
                  <StatusIcon className="w-3 h-3" /> {asset.status}
                </span>
              </div>

              <div className="space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-warm-400">Assigned to</span>
                  <span className="font-medium text-slate-700 dark:text-slate-200">{asset.assignedTo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-warm-400">Department</span>
                  <span className="font-medium text-slate-700 dark:text-slate-200">{asset.department}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-warm-400">Condition</span>
                  <span className={`font-medium ${asset.condition === "Excellent" ? "text-emerald-600" : asset.condition === "Good" ? "text-blue-600" : asset.condition === "Fair" ? "text-amber-600" : "text-red-600"}`}>{asset.condition}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-warm-400">Warranty</span>
                  <span className="font-medium text-slate-700 dark:text-slate-200">{asset.warranty}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {filtered.length === 0 && (
        <div className="glass-card p-8 text-center dark:bg-slate-800 dark:border-slate-700">
          <Package className="w-8 h-8 text-warm-300 mx-auto mb-2" />
          <p className="text-sm text-slate-600 dark:text-slate-300">No assets found</p>
        </div>
      )}
    </div>
  );
}
