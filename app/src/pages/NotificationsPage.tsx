import { useState } from "react";
import { Bell, CheckCircle, Clock, Trash2, Filter, Search } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useDataStore<any[]>("notifications");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const markRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: "yes" } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: "yes" })));
  };

  const clearAll = () => {
    if (confirm("Clear all notifications?")) {
      setNotifications([]);
    }
  };

  const filtered = notifications.filter(n => {
    const matchesSearch = (n.title + n.message).toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" ? true : filter === "unread" ? n.isRead === "no" : n.type === filter;
    return matchesSearch && matchesFilter;
  });

  const unreadCount = notifications.filter(n => n.isRead === "no").length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Notifications</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">{unreadCount} unread, {notifications.length} total</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={markAllRead} className="px-3 py-2 rounded-xl border border-warm-200 dark:border-slate-700 text-xs font-medium flex items-center gap-2 hover:bg-[#F5F1EB] dark:hover:bg-slate-800">
            <CheckCircle className="w-3.5 h-3.5" /> Mark all read
          </button>
          <button onClick={clearAll} className="px-3 py-2 rounded-xl border border-red-200 text-red-500 text-xs font-medium flex items-center gap-2 hover:bg-red-50">
            <Trash2 className="w-3.5 h-3.5" /> Clear all
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative max-w-xs">
          <Search className="w-3.5 h-3.5 text-warm-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search notifications..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs dark:text-white" />
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          {["all", "unread", "ticket_assigned", "task_due", "system"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-colors ${filter === f ? "bg-[#1B2D4F] text-white" : "bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700 text-warm-500"}`}>
              {f === "all" ? "All" : f === "unread" ? `Unread (${unreadCount})` : f.replace(/_/g, " ")}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map(n => (
          <div key={n.id} onClick={() => markRead(n.id)}
            className={`glass-card p-4 dark:bg-slate-800 dark:border-slate-700 flex items-start gap-4 cursor-pointer transition-colors hover:shadow-md ${n.isRead === "no" ? "border-l-4 border-l-blue-500" : ""}`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${n.type === "ticket_assigned" ? "bg-blue-50" : n.type === "task_due" ? "bg-amber-50" : "bg-purple-50"}`}>
              <Bell className={`w-5 h-5 ${n.type === "ticket_assigned" ? "text-blue-500" : n.type === "task_due" ? "text-amber-500" : "text-purple-500"}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className={`text-sm ${n.isRead === "no" ? "font-semibold text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-300"}`}>{n.title}</h3>
                {n.isRead === "no" && <span className="w-2 h-2 bg-blue-500 rounded-full" />}
              </div>
              <p className="text-[11px] text-warm-500 dark:text-slate-400">{n.message}</p>
              <p className="text-[10px] text-warm-400 mt-1">{new Date(n.createdAt).toLocaleString("en-ZA")}</p>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="glass-card p-8 text-center dark:bg-slate-800 dark:border-slate-700">
            <Bell className="w-8 h-8 text-warm-300 mx-auto mb-2" />
            <p className="text-sm text-slate-600 dark:text-slate-300">No notifications</p>
          </div>
        )}
      </div>
    </div>
  );
}
