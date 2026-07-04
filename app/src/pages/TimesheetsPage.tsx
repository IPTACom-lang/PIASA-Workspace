import { useState } from "react";
import { Clock, Calendar, ChevronLeft, ChevronRight, CheckCircle, AlertCircle } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const DEFAULT_HOURS: Record<number, Record<string, number>> = {
  1: { Mon: 8, Tue: 8, Wed: 7.5, Thu: 8, Fri: 6 },
  2: { Mon: 8, Tue: 8, Wed: 8, Thu: 8, Fri: 7 },
  3: { Mon: 8, Tue: 7, Wed: 8, Thu: 8, Fri: 8 },
  4: { Mon: 8.5, Tue: 8, Wed: 8, Thu: 9, Fri: 7 },
  5: { Mon: 8, Tue: 8, Wed: 8, Thu: 8, Fri: 5 },
  6: { Mon: 10, Tue: 9, Wed: 8, Thu: 9, Fri: 8 },
  7: { Mon: 8, Tue: 8, Wed: 8, Thu: 8, Fri: 8 },
  8: { Mon: 7, Tue: 8, Wed: 8, Thu: 7, Fri: 6 },
};

export default function TimesheetsPage() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedStaff, setSelectedStaff] = useState<number | null>(null);
  const [staff] = useDataStore<any[]>("staff");

  const currentUser = JSON.parse(localStorage.getItem("piasa_staff") || "{}");
  const viewingStaff = selectedStaff ? staff.find((s: any) => s.id === selectedStaff) : null;
  const staffId = viewingStaff?.id || currentUser.id || 1;
  const entries = DEFAULT_HOURS[staffId] || DEFAULT_HOURS[1];
  const totalHours = Object.values(entries).reduce((a, b) => a + b, 0);
  const avgHours = (totalHours / 5).toFixed(1);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Timesheets</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">Track hours and attendance</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setWeekOffset(w => w - 1)} className="p-2 rounded-lg border border-warm-200 dark:border-slate-700 hover:bg-[#F5F1EB] dark:hover:bg-slate-800">
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-xs font-medium px-3 py-2 rounded-lg bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700 dark:text-white">
            Week of {new Date(Date.now() + weekOffset * 7 * 86400000).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" })}
          </span>
          <button onClick={() => setWeekOffset(w => w + 1)} className="p-2 rounded-lg border border-warm-200 dark:border-slate-700 hover:bg-[#F5F1EB] dark:hover:bg-slate-800">
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card p-3 dark:bg-slate-800 dark:border-slate-700 text-center">
          <Clock className="w-5 h-5 text-[#C4943A] mx-auto mb-1" />
          <p className="text-lg font-bold text-slate-900 dark:text-white">{totalHours}h</p>
          <p className="text-[10px] text-warm-400">Total Hours</p>
        </div>
        <div className="glass-card p-3 dark:bg-slate-800 dark:border-slate-700 text-center">
          <Calendar className="w-5 h-5 text-[#C4943A] mx-auto mb-1" />
          <p className="text-lg font-bold text-slate-900 dark:text-white">{avgHours}h</p>
          <p className="text-[10px] text-warm-400">Daily Average</p>
        </div>
        <div className="glass-card p-3 dark:bg-slate-800 dark:border-slate-700 text-center">
          <CheckCircle className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-slate-900 dark:text-white">{totalHours >= 40 ? "100%" : `${Math.round((totalHours / 40) * 100)}%`}</p>
          <p className="text-[10px] text-warm-400">Completion</p>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button onClick={() => setSelectedStaff(null)} className={`shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${!selectedStaff ? "bg-[#1B2D4F] text-white" : "bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700 text-warm-500"}`}>
          My Timesheet
        </button>
        {staff.filter((s: any) => s.id !== currentUser.id).map((s: any) => (
          <button key={s.id} onClick={() => setSelectedStaff(s.id)}
            className={`shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors flex items-center gap-1.5 ${selectedStaff === s.id ? "bg-[#1B2D4F] text-white" : "bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700 text-warm-500"}`}>
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] flex items-center justify-center">
              <span className="text-white text-[6px] font-bold">{s.name[0]}</span>
            </div>
            {s.name.split(" ")[0]}
          </button>
        ))}
      </div>

      <div className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            {viewingStaff ? `${viewingStaff.name}'s Hours` : "My Hours"}
          </h3>
          <span className={`text-[10px] px-2 py-1 rounded-full font-semibold ${totalHours >= 40 ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}>
            {totalHours >= 40 ? <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3" /> On Target</span> : <span className="flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Below Target</span>}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-[10px] text-warm-400 uppercase">
                <th className="text-left py-2 font-medium">Day</th>
                <th className="text-left py-2 font-medium">Hours</th>
                <th className="text-left py-2 font-medium">Progress</th>
                <th className="text-left py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {DAYS.map(day => {
                const hours = entries[day] || 0;
                const pct = Math.min((hours / 8) * 100, 100);
                return (
                  <tr key={day} className="border-t border-warm-100 dark:border-slate-700">
                    <td className="py-2.5 text-xs font-medium text-slate-700 dark:text-slate-300">{day}</td>
                    <td className="py-2.5 text-xs text-slate-600 dark:text-slate-300">{hours}h</td>
                    <td className="py-2.5 w-32">
                      <div className="h-2 bg-warm-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#1B2D4F] to-[#C4943A] rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </td>
                    <td className="py-2.5">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${hours >= 8 ? "bg-emerald-50 text-emerald-600" : hours >= 6 ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"}`}>
                        {hours >= 8 ? "Complete" : hours >= 6 ? "Partial" : "Low"}
                      </span>
                    </td>
                  </tr>
                );
              })}
              <tr className="border-t-2 border-warm-200 dark:border-slate-600">
                <td className="py-2.5 text-xs font-bold text-slate-900 dark:text-white">Total</td>
                <td className="py-2.5 text-xs font-bold text-slate-900 dark:text-white">{totalHours}h</td>
                <td colSpan={2} className="py-2.5 text-[10px] text-warm-400">Target: 40h / week</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
