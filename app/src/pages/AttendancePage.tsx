import { useState } from "react";
import { UserCheck, UserX, Clock, Users, Calendar } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const STATUS: Record<number, Record<string, string>> = {
  1: { Mon: "present", Tue: "present", Wed: "present", Thu: "present", Fri: "present" },
  2: { Mon: "present", Tue: "present", Wed: "present", Thu: "present", Fri: "late" },
  3: { Mon: "present", Tue: "present", Wed: "present", Thu: "present", Fri: "present" },
  4: { Mon: "present", Tue: "late", Wed: "present", Thu: "present", Fri: "present" },
  5: { Mon: "present", Tue: "present", Wed: "present", Thu: "present", Fri: "absent" },
  6: { Mon: "present", Tue: "present", Wed: "present", Thu: "present", Fri: "present" },
  7: { Mon: "present", Tue: "present", Wed: "present", Thu: "present", Fri: "present" },
  8: { Mon: "present", Tue: "present", Wed: "late", Thu: "present", Fri: "present" },
};

export default function AttendancePage() {
  const [staff] = useDataStore<any[]>("staff");
  const [selectedStaff, setSelectedStaff] = useState<number | null>(null);

  const presentCount = Object.values(STATUS).filter(s => Object.values(s).every(v => v === "present")).length;
  const lateCount = Object.values(STATUS).filter(s => Object.values(s).some(v => v === "late")).length;
  const absentCount = Object.values(STATUS).filter(s => Object.values(s).some(v => v === "absent")).length;

  return (
    <div className="space-y-5 max-w-[1200px]">
      <div><h1 className="text-lg font-bold text-slate-900 dark:text-white">Attendance</h1><p className="text-xs text-slate-400">Weekly attendance tracker</p></div>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 text-center"><UserCheck className="w-5 h-5 text-emerald-500 mx-auto mb-1" /><p className="text-lg font-bold text-slate-900 dark:text-white">{presentCount}</p><p className="text-[10px] text-slate-400">Present All Week</p></div>
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 text-center"><Clock className="w-5 h-5 text-amber-500 mx-auto mb-1" /><p className="text-lg font-bold text-slate-900 dark:text-white">{lateCount}</p><p className="text-[10px] text-slate-400">Late This Week</p></div>
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 text-center"><UserX className="w-5 h-5 text-red-500 mx-auto mb-1" /><p className="text-lg font-bold text-slate-900 dark:text-white">{absentCount}</p><p className="text-[10px] text-slate-400">Absent</p></div>
      </div>
      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-5 overflow-x-auto">
        <table className="w-full">
          <thead><tr className="text-[10px] text-slate-400 uppercase"><th className="text-left py-2 font-medium">Employee</th>{DAYS.map(d => <th key={d} className="text-center py-2 font-medium">{d}</th>)}<th className="text-center py-2 font-medium">Rate</th></tr></thead>
          <tbody>
            {staff.map(s => {
              const st = STATUS[s.id] || {};
              const present = Object.values(st).filter(v => v === "present").length;
              return (
                <tr key={s.id} className="border-t border-slate-100 dark:border-slate-700">
                  <td className="py-2.5 flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#1B2D4F] to-[#3B5B8D] flex items-center justify-center"><span className="text-white text-[7px] font-bold">{s.name[0]}</span></div><span className="text-xs font-medium text-slate-700 dark:text-slate-300">{s.name.split(" ")[0]}</span></td>
                  {DAYS.map(d => <td key={d} className="text-center py-2.5">{st[d] === "present" ? <UserCheck className="w-4 h-4 text-emerald-500 mx-auto" /> : st[d] === "late" ? <Clock className="w-4 h-4 text-amber-500 mx-auto" /> : st[d] === "absent" ? <UserX className="w-4 h-4 text-red-500 mx-auto" /> : <span className="text-xs text-slate-300">-</span>}</td>)}
                  <td className="text-center py-2.5"><span className="text-xs font-bold text-slate-700 dark:text-slate-200">{Math.round((present / 5) * 100)}%</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
