import { Award, TrendingUp, Star, Target, Zap, Users } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";

export default function PerformancePage() {
  const [staff] = useDataStore<any[]>("staff");

  const performanceData = staff.map((s: any, i: number) => ({
    ...s,
    score: [90, 83, 88, 91, 80, 88, 86, 79][i] || 85,
    tasksDone: [18, 15, 22, 20, 16, 28, 24, 19][i] || 20,
    attendance: [98, 95, 97, 99, 96, 92, 98, 94][i] || 96,
  }));

  return (
    <div className="space-y-5 max-w-[1200px]">
      <div><h1 className="text-lg font-bold text-slate-900 dark:text-white">Performance Reviews</h1><p className="text-xs text-slate-400">Q2 2024 Performance Analytics</p></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 text-center"><Award className="w-5 h-5 text-amber-500 mx-auto mb-1" /><p className="text-lg font-bold text-slate-900 dark:text-white">87%</p><p className="text-[10px] text-slate-400">Avg Score</p></div>
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 text-center"><Target className="w-5 h-5 text-blue-500 mx-auto mb-1" /><p className="text-lg font-bold text-slate-900 dark:text-white">94%</p><p className="text-[10px] text-slate-400">Goal Completion</p></div>
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 text-center"><Zap className="w-5 h-5 text-emerald-500 mx-auto mb-1" /><p className="text-lg font-bold text-slate-900 dark:text-white">162</p><p className="text-[10px] text-slate-400">Tasks Completed</p></div>
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 text-center"><Users className="w-5 h-5 text-purple-500 mx-auto mb-1" /><p className="text-lg font-bold text-slate-900 dark:text-white">{staff.length}</p><p className="text-[10px] text-slate-400">Evaluated</p></div>
      </div>
      <div className="space-y-2">
        {performanceData.sort((a: any, b: any) => b.score - a.score).map((p: any) => (
          <div key={p.id} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1B2D4F] to-[#3B5B8D] flex items-center justify-center shrink-0"><span className="text-white text-xs font-bold">{p.name[0]}</span></div>
            <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-slate-900 dark:text-white">{p.name}</p><p className="text-[10px] text-slate-400">{p.role} &middot; {p.department}</p></div>
            <div className="hidden md:flex items-center gap-6 text-[11px]">
              <div className="text-center"><p className="font-bold text-slate-700 dark:text-slate-200">{p.score}%</p><p className="text-[9px] text-slate-400">Score</p></div>
              <div className="text-center"><p className="font-bold text-slate-700 dark:text-slate-200">{p.tasksDone}</p><p className="text-[9px] text-slate-400">Tasks</p></div>
              <div className="text-center"><p className="font-bold text-slate-700 dark:text-slate-200">{p.attendance}%</p><p className="text-[9px] text-slate-400">Attendance</p></div>
            </div>
            <div className="w-24"><div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full" style={{ width: `${p.score}%` }} /></div></div>
            <div className="flex items-center gap-0.5">
              {[1,2,3,4,5].map(s => <Star key={s} className={`w-3 h-3 ${s <= Math.round(p.score / 20) ? "text-amber-400 fill-amber-400" : "text-slate-200"}`} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
