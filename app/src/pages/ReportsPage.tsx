import { useState } from "react";
import { BarChart3, Download, FileText, Calendar, TrendingUp, Shield, TicketCheck, ClipboardList } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";

export default function ReportsPage() {
  const [tickets] = useDataStore<any[]>("tickets");
  const [tasks] = useDataStore<any[]>("tasks");
  const [staff] = useDataStore<any[]>("staff");

  // Calculate real stats
  const ticketStats = {
    total: tickets.length,
    critical: tickets.filter(t => t.priority === "critical").length,
    high: tickets.filter(t => t.priority === "high").length,
    resolved: tickets.filter(t => t.status === "resolved").length,
    escalated: tickets.filter(t => t.isVipEscalated === "yes").length,
    byCategory: ["Technical", "Software", "Hardware", "Network", "HR", "General"].map(cat => ({
      category: cat,
      count: tickets.filter(t => t.category === cat).length
    })),
  };

  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === "completed").length,
    inProgress: tasks.filter(t => t.status === "in_progress").length,
    notStarted: tasks.filter(t => t.status === "not_started").length,
  };

  const monthlyTickets = [
    { month: "Jan", count: 8 }, { month: "Feb", count: 12 }, { month: "Mar", count: 15 },
    { month: "Apr", count: 10 }, { month: "May", count: 18 }, { month: "Jun", count: tickets.length },
  ];
  const maxMonthly = Math.max(...monthlyTickets.map(m => m.count), 1);

  const REPORTS = [
    { id: 1, title: "Monthly Ticket Summary", type: "PDF", generated: "2024-06-30", icon: FileText },
    { id: 2, title: "Q2 Performance Report", type: "XLSX", generated: "2024-06-28", icon: BarChart3 },
    { id: 3, title: "Field Operations Log", type: "PDF", generated: "2024-06-27", icon: Shield },
    { id: 4, title: "Staff Activity Report", type: "PDF", generated: "2024-06-25", icon: ClipboardList },
    { id: 5, title: "VIP Escalation Analysis", type: "PDF", generated: "2024-06-24", icon: TicketCheck },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Reports & Analytics</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">Comprehensive analytics and reports</p>
        </div>
        <button className="px-3 py-2 rounded-xl bg-[#1B2D4F] text-white text-xs font-medium flex items-center gap-2 hover:bg-[#243B5D]">
          <Download className="w-3.5 h-3.5" /> Export Report
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="glass-card p-3 dark:bg-slate-800 dark:border-slate-700 text-center">
          <TicketCheck className="w-5 h-5 text-red-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-slate-900 dark:text-white">{ticketStats.critical}</p>
          <p className="text-[10px] text-warm-400">Critical Tickets</p>
        </div>
        <div className="glass-card p-3 dark:bg-slate-800 dark:border-slate-700 text-center">
          <TicketCheck className="w-5 h-5 text-orange-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-slate-900 dark:text-white">{ticketStats.high}</p>
          <p className="text-[10px] text-warm-400">High Priority</p>
        </div>
        <div className="glass-card p-3 dark:bg-slate-800 dark:border-slate-700 text-center">
          <ClipboardList className="w-5 h-5 text-blue-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-slate-900 dark:text-white">{taskStats.completed}/{taskStats.total}</p>
          <p className="text-[10px] text-warm-400">Tasks Completed</p>
        </div>
        <div className="glass-card p-3 dark:bg-slate-800 dark:border-slate-700 text-center">
          <Shield className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-slate-900 dark:text-white">{ticketStats.resolved}</p>
          <p className="text-[10px] text-warm-400">Tickets Resolved</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Monthly Trend */}
        <div className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Monthly Ticket Trend</h3>
          <div className="flex items-end gap-3 h-40">
            {monthlyTickets.map(m => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] text-slate-600 dark:text-slate-300">{m.count}</span>
                <div className="w-full bg-gradient-to-t from-[#1B2D4F] to-[#C4943A] rounded-t-sm transition-all" style={{ height: `${(m.count / maxMonthly) * 120}px` }} />
                <span className="text-[9px] text-warm-400">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* By Category */}
        <div className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Tickets by Category</h3>
          <div className="space-y-2.5">
            {ticketStats.byCategory.map(cat => (
              <div key={cat.category}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-600 dark:text-slate-300">{cat.category}</span>
                  <span className="text-warm-400">{cat.count}</span>
                </div>
                <div className="h-2 bg-warm-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-[#C4943A] rounded-full" style={{ width: `${(cat.count / Math.max(ticketStats.total, 1)) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Generated Reports */}
      <div className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Generated Reports</h3>
        <div className="space-y-2">
          {REPORTS.map(r => (
            <div key={r.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#F5F1EB] dark:hover:bg-slate-700/50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
                <r.icon className="w-4 h-4 text-red-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-slate-700 dark:text-slate-200">{r.title}</p>
                <p className="text-[9px] text-warm-400">{r.type} &middot; Generated {new Date(r.generated).toLocaleDateString("en-ZA")}</p>
              </div>
              <button className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
