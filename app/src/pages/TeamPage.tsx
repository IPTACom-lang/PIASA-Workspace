import { useState } from "react";
import { Users, Crown, Star, UserCheck, Search, Phone, Mail, Shield, ChevronDown } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";

const VIP_CONFIG: Record<string, { icon: typeof Crown; color: string; bg: string; label: string }> = {
  executive: { icon: Crown, color: "text-amber-600", bg: "bg-gradient-to-r from-amber-50 to-yellow-50", label: "EXECUTIVE" },
  manager: { icon: Star, color: "text-blue-600", bg: "bg-gradient-to-r from-blue-50 to-indigo-50", label: "MANAGER" },
  staff: { icon: UserCheck, color: "text-emerald-600", bg: "bg-gradient-to-r from-emerald-50 to-green-50", label: "STAFF" },
};

export default function TeamPage() {
  const [staff] = useDataStore<any[]>("staff");
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");

  const filtered = staff.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase());
    const matchesDept = deptFilter === "all" || s.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  const departments = ["all", ...Array.from(new Set(staff.map(s => s.department)))];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Team Directory</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">{staff.length} team members across {departments.length - 1} departments</p>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative max-w-xs">
          <Search className="w-3.5 h-3.5 text-warm-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search team..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs dark:text-white" />
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          {departments.map(d => (
            <button key={d} onClick={() => setDeptFilter(d)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-colors ${deptFilter === d ? "bg-[#1B2D4F] text-white" : "bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700 text-warm-500"}`}>
              {d === "all" ? "All" : d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        {filtered.map(member => {
          const vip = VIP_CONFIG[member.vipTier] || VIP_CONFIG.staff;
          const VipIcon = vip.icon;
          return (
            <div key={member.id} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] flex items-center justify-center">
                  <span className="text-white text-sm font-bold">{member.name[0]}</span>
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${vip.bg}`}>
                  <VipIcon className={`w-3 h-3 ${vip.color}`} />
                  <span className={`text-[8px] font-bold ${vip.color}`}>{vip.label}</span>
                </div>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{member.name}</h3>
              <p className="text-[11px] text-warm-500 dark:text-slate-400 mb-1">{member.role}</p>
              <p className="text-[10px] text-warm-400 mb-3">{member.department}</p>

              <div className="space-y-1.5 text-[10px]">
                <div className="flex items-center gap-2 text-warm-500">
                  <Mail className="w-3 h-3" />
                  <span>{member.email}</span>
                </div>
                <div className="flex items-center gap-2 text-warm-500">
                  <Phone className="w-3 h-3" />
                  <span>{member.phone}</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-warm-100 dark:border-slate-700 flex items-center justify-between">
                <span className="text-[9px] text-warm-400">Since {new Date(member.joinDate).getFullYear()}</span>
                <span className="text-[9px] text-warm-400">{member.birthday}</span>
              </div>
            </div>
          );
        })}
      </div>
      {filtered.length === 0 && (
        <div className="glass-card p-8 text-center dark:bg-slate-800 dark:border-slate-700">
          <Users className="w-8 h-8 text-warm-300 mx-auto mb-2" />
          <p className="text-sm text-slate-600 dark:text-slate-300">No team members found</p>
        </div>
      )}
    </div>
  );
}
