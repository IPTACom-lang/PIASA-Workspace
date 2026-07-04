import { Brain, TrendingUp, Users, DollarSign, Target, Zap, Shield, BarChart3, Download } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";

export default function BIPage() {
  const [tickets] = useDataStore<any[]>("tickets");
  const [tasks] = useDataStore<any[]>("tasks");
  const [staff] = useDataStore<any[]>("staff");

  const insights = [
    { icon: TrendingUp, title: "Productivity Forecast", desc: "Based on current velocity, Q3 productivity will increase by 14%.", color: "text-emerald-500", bg: "bg-emerald-50" },
    { icon: Shield, title: "Risk Alert", desc: `${tickets.filter((t: any) => t.priority === "critical").length} critical tickets require immediate executive attention.`, color: "text-red-500", bg: "bg-red-50" },
    { icon: Users, title: "Staffing Recommendation", desc: "Field Operations is at 88% capacity. Consider hiring 2 additional inspectors.", color: "text-blue-500", bg: "bg-blue-50" },
    { icon: DollarSign, title: "Budget Insight", desc: "Technology budget is 72% utilized. Server upgrade should proceed in Q3.", color: "text-amber-500", bg: "bg-amber-50" },
    { icon: Target, title: "Goal Progress", desc: "Annual counterfeit reduction target is 65% complete. On track for Q4 completion.", color: "text-purple-500", bg: "bg-purple-50" },
    { icon: Zap, title: "Efficiency Gain", desc: "New ticket system reduced average resolution time by 23% since implementation.", color: "text-cyan-500", bg: "bg-cyan-50" },
  ];

  return (
    <div className="space-y-5 max-w-[1200px]">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div><h1 className="text-lg font-bold text-slate-900 dark:text-white">Business Intelligence</h1><p className="text-xs text-slate-400">AI-powered insights and analytics</p></div>
        <button className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800"><Download className="w-3.5 h-3.5" /> Export Report</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {insights.map((insight, i) => (
          <div key={i} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-5 flex items-start gap-4">
            <div className={`w-10 h-10 rounded-xl ${insight.bg} flex items-center justify-center shrink-0`}><insight.icon className={`w-5 h-5 ${insight.color}`} /></div>
            <div><h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">{insight.title}</h3><p className="text-xs text-slate-500 dark:text-slate-400">{insight.desc}</p></div>
          </div>
        ))}
      </div>
      <div className="bg-gradient-to-br from-[#1B2D4F] to-[#2B4D7F] rounded-2xl p-6 text-white">
        <div className="flex items-center gap-2 mb-4"><Brain className="w-5 h-5 text-amber-400" /><h3 className="text-sm font-bold">PIASA AI Strategic Recommendations</h3></div>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur rounded-xl p-4"><p className="text-xs font-semibold text-amber-300 mb-1">Priority 1</p><p className="text-sm">Expand field operations to Mpumalanga region based on 40% increase in counterfeit reports.</p></div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-4"><p className="text-xs font-semibold text-amber-300 mb-1">Priority 2</p><p className="text-sm">Upgrade verification database infrastructure before Q3 peak season.</p></div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-4"><p className="text-xs font-semibold text-amber-300 mb-1">Priority 3</p><p className="text-sm">Launch consumer mobile app for real-time product verification by September.</p></div>
        </div>
      </div>
    </div>
  );
}
