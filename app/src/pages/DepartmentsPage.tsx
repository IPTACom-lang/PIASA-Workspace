import { Users, Building2, Phone, Mail, ChevronRight } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";

export default function DepartmentsPage() {
  const [staff] = useDataStore<any[]>("staff");

  const departments = [
    { id: 1, name: "Executive", code: "EXEC", description: "Executive leadership and strategic direction" },
    { id: 2, name: "Finance", code: "FIN", description: "Financial management and accounting" },
    { id: 3, name: "Technology", code: "TECH", description: "IT infrastructure, systems and cybersecurity" },
    { id: 4, name: "Administration", code: "ADMIN", description: "Office administration and HR operations" },
    { id: 5, name: "Field Operations", code: "FIELD", description: "Field inspections and enforcement" },
    { id: 6, name: "Compliance", code: "COMP", description: "Legal compliance and regulatory affairs" },
    { id: 7, name: "Marketing", code: "MKT", description: "Marketing, PR and community engagement" },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Departments</h1>
        <p className="text-xs text-warm-500 dark:text-slate-400">{departments.length} departments across PIASA</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {departments.map(dept => {
          const members = staff.filter((s: any) => s.department === dept.name);
          const head = members.find((m: any) => m.vipTier === "executive") || members[0];
          return (
            <div key={dept.id} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-[#D4A853]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{dept.name}</h3>
                    <span className="text-[10px] text-warm-400 font-mono">{dept.code}</span>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-1 rounded-full bg-blue-50 text-blue-600 font-semibold">{members.length} members</span>
              </div>

              <p className="text-[11px] text-warm-500 dark:text-slate-400 mb-3">{dept.description}</p>

              {head && (
                <div className="p-2 bg-[#F5F1EB] dark:bg-slate-700/50 rounded-lg mb-3">
                  <p className="text-[9px] text-warm-400 uppercase tracking-wider mb-1">Department Head</p>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] flex items-center justify-center">
                      <span className="text-white text-[7px] font-bold">{head.name[0]}</span>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-slate-700 dark:text-slate-200">{head.name}</p>
                      <p className="text-[9px] text-warm-400">{head.role}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {members.slice(0, 5).map((m: any) => (
                    <div key={m.id} className="w-6 h-6 rounded-full bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] flex items-center justify-center ring-2 ring-white dark:ring-slate-800">
                      <span className="text-white text-[7px] font-bold">{m.name[0]}</span>
                    </div>
                  ))}
                  {members.length > 5 && (
                    <div className="w-6 h-6 rounded-full bg-warm-100 dark:bg-slate-700 flex items-center justify-center ring-2 ring-white dark:ring-slate-800">
                      <span className="text-[7px] text-warm-500">+{members.length - 5}</span>
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-[#C4943A] font-medium flex items-center gap-1">
                  Details <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Organization Overview</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-[#F5F1EB] dark:bg-slate-700/50 rounded-xl">
            <Users className="w-5 h-5 text-[#C4943A] mx-auto mb-1" />
            <p className="text-lg font-bold text-slate-900 dark:text-white">{staff.length}</p>
            <p className="text-[10px] text-warm-400">Total Staff</p>
          </div>
          <div className="text-center p-3 bg-[#F5F1EB] dark:bg-slate-700/50 rounded-xl">
            <Building2 className="w-5 h-5 text-[#C4943A] mx-auto mb-1" />
            <p className="text-lg font-bold text-slate-900 dark:text-white">{departments.length}</p>
            <p className="text-[10px] text-warm-400">Departments</p>
          </div>
          <div className="text-center p-3 bg-[#F5F1EB] dark:bg-slate-700/50 rounded-xl">
            <Phone className="w-5 h-5 text-[#C4943A] mx-auto mb-1" />
            <p className="text-lg font-bold text-slate-900 dark:text-white">3</p>
            <p className="text-[10px] text-warm-400">Office Locations</p>
          </div>
          <div className="text-center p-3 bg-[#F5F1EB] dark:bg-slate-700/50 rounded-xl">
            <Mail className="w-5 h-5 text-[#C4943A] mx-auto mb-1" />
            <p className="text-lg font-bold text-slate-900 dark:text-white">24h</p>
            <p className="text-[10px] text-warm-400">Response Time</p>
          </div>
        </div>
      </div>
    </div>
  );
}
