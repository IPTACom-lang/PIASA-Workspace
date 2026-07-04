import { useState } from "react";
import { Shield, Search, Check, X, BadgeCheck } from "lucide-react";

interface Inspector {
  id: string;
  name: string;
  badge: string;
  region: string;
  status: "active" | "suspended" | "expired";
  expiry: string;
  specialisations: string[];
}

const INSPECTORS: Record<string, Inspector> = {
  "PI-2024-001": {
    id: "PI-2024-001",
    name: "Samuel Mpho Mabitsela",
    badge: "PI-2024-001",
    region: "Gauteng",
    status: "active",
    expiry: "2025-12-31",
    specialisations: ["Pharmaceuticals", "Food & Beverage", "Cosmetics"],
  },
  "PI-2024-002": {
    id: "PI-2024-002",
    name: "William Mathaba",
    badge: "PI-2024-002",
    region: "Western Cape",
    status: "active",
    expiry: "2025-12-31",
    specialisations: ["Electronics", "Automotive Parts"],
  },
  "PI-2023-045": {
    id: "PI-2023-045",
    name: "Sipho Nkosi",
    badge: "PI-2023-045",
    region: "KwaZulu-Natal",
    status: "suspended",
    expiry: "2024-06-30",
    specialisations: ["Clothing & Textiles"],
  },
  "PI-2022-112": {
    id: "PI-2022-112",
    name: "Dineo Moloi",
    badge: "PI-2022-112",
    region: "Free State",
    status: "expired",
    expiry: "2024-01-15",
    specialisations: ["Food & Beverage"],
  },
};

export default function VerifyInspectorPage() {
  const [badge, setBadge] = useState("");
  const [result, setResult] = useState<Inspector | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    const trimmed = badge.trim().toUpperCase();
    setResult(INSPECTORS[trimmed] || null);
    setSearched(true);
  };

  return (
    <div>
      <section className="relative py-20 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/hero-bg.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full border border-white/20 mb-6">
            <BadgeCheck className="w-4 h-4 text-[#D4A853]" />
            <span className="text-white/80 text-sm">Inspector Verification</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Verify an <span className="text-[#D4A853]">Inspector</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            Confirm that a PIASA inspector is legitimate by entering their badge number. Protect yourself from impersonators.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F1EB]">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-slate-800 mb-2">Enter Inspector Badge Number</label>
            <div className="flex gap-3">
              <input
                type="text"
                value={badge}
                onChange={e => setBadge(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSearch()}
                placeholder="e.g. PI-2024-001"
                className="flex-1 px-4 py-3 rounded-lg border border-warm-200 bg-white text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30"
              />
              <button onClick={handleSearch} className="btn-navy px-5 py-3 text-sm">
                <Search className="w-4 h-4" />
              </button>
            </div>
            <p className="text-warm-400 text-xs mt-2">Try: PI-2024-001 (active), PI-2023-045 (suspended), PI-2022-112 (expired)</p>
          </div>

          {searched && result && (
            <div className={`glass-card p-6 mt-4 border-l-4 ${
              result.status === "active" ? "border-l-emerald-500" :
              result.status === "suspended" ? "border-l-amber-500" : "border-l-red-500"
            }`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  result.status === "active" ? "bg-emerald-50" :
                  result.status === "suspended" ? "bg-amber-50" : "bg-red-50"
                }`}>
                  {result.status === "active" ? <Check className="w-6 h-6 text-emerald-500" /> :
                   result.status === "suspended" ? <Shield className="w-6 h-6 text-amber-500" /> :
                   <X className="w-6 h-6 text-red-500" />}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{result.name}</h3>
                  <p className="text-warm-500 text-xs">Badge: {result.badge}</p>
                </div>
              </div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${
                result.status === "active" ? "bg-emerald-50 text-emerald-600" :
                result.status === "suspended" ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"
              }`}>
                {result.status.toUpperCase()}
              </span>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-warm-500">Region</span><span className="font-medium text-slate-800">{result.region}</span></div>
                <div className="flex justify-between"><span className="text-warm-500">Badge Expiry</span><span className="font-medium text-slate-800">{result.expiry}</span></div>
                <div>
                  <span className="text-warm-500">Specialisations</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {result.specialisations.map(s => (
                      <span key={s} className="px-2 py-0.5 bg-[#1B2D4F] text-white text-[10px] rounded-full">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {searched && !result && (
            <div className="glass-card p-6 mt-4 text-center">
              <X className="w-10 h-10 text-red-400 mx-auto mb-2" />
              <h3 className="font-semibold text-slate-900 mb-1">Inspector Not Found</h3>
              <p className="text-warm-500 text-sm">This badge number is not in our system. If someone is claiming to be a PIASA inspector with this badge, please report it immediately.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
