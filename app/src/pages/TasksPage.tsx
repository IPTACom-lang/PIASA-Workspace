import { useState } from "react";
import { ClipboardList, Plus, Search, X, CheckCircle, Clock, AlertTriangle, ChevronDown } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";
import { getStaffName, addActivity } from "@/lib/localData";

const STATUS_STYLES: Record<string, { bg: string; text: string }> = {
  not_started: { bg: "bg-slate-100", text: "text-slate-600" },
  in_progress: { bg: "bg-blue-50", text: "text-blue-600" },
  pending_review: { bg: "bg-amber-50", text: "text-amber-600" },
  completed: { bg: "bg-emerald-50", text: "text-emerald-600" },
  cancelled: { bg: "bg-red-50", text: "text-red-600" },
};

export default function TasksPage() {
  const [tasks, setTasks] = useDataStore<any[]>("tasks");
  const [staff] = useDataStore<any[]>("staff");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", priority: "medium", assignedTo: "", project: "", dueDate: "" });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask = {
      id: Date.now(),
      title: form.title,
      description: form.description,
      status: "not_started",
      priority: form.priority,
      assignedTo: parseInt(form.assignedTo),
      project: form.project,
      progress: 0,
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
    addActivity("TASK_CREATED", "task", `Created: ${form.title}`);
    setShowForm(false);
    setForm({ title: "", description: "", priority: "medium", assignedTo: "", project: "", dueDate: "" });
  };

  const handleStatusChange = (taskId: number, newStatus: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== taskId) return t;
      const progress = newStatus === "completed" ? 100 : newStatus === "in_progress" ? Math.max(t.progress, 25) : newStatus === "not_started" ? 0 : t.progress;
      return { ...t, status: newStatus, progress };
    }));
    addActivity(newStatus === "completed" ? "TASK_COMPLETED" : "STATUS_CHANGED", "task", `Status: ${newStatus}`, taskId);
  };

  const handleProgressChange = (taskId: number, progress: number) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, progress, status: progress === 100 ? "completed" : progress > 0 ? "in_progress" : t.status } : t));
  };

  const handleDelete = (taskId: number) => {
    if (confirm("Delete this task?")) {
      setTasks(prev => prev.filter(t => t.id !== taskId));
      addActivity("TASK_DELETED", "task", "Task deleted", taskId);
    }
  };

  const filtered = tasks.filter(t => {
    const matchesSearch = (t.title + (t.project || "")).toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Tasks</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">{tasks.length} tasks, {tasks.filter(t => t.status === "completed").length} completed</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="px-3 py-2 rounded-xl bg-[#1B2D4F] text-white text-xs font-medium flex items-center gap-2 hover:bg-[#243B5D]">
          {showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {showForm ? "Cancel" : "New Task"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Create New Task</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <input required placeholder="Task title" value={form.title} onChange={e => setForm({...form, title: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white col-span-full md:col-span-2" />
            <input placeholder="Project" value={form.project} onChange={e => setForm({...form, project: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white col-span-full" rows={2} />
            <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
            <select required value={form.assignedTo} onChange={e => setForm({...form, assignedTo: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white">
              <option value="">Assign to...</option>
              {staff.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <input type="date" value={form.dueDate} onChange={e => setForm({...form, dueDate: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
          </div>
          <button type="submit" className="px-4 py-2 rounded-lg bg-[#1B2D4F] text-white text-xs font-medium hover:bg-[#243B5D]">Create Task</button>
        </form>
      )}

      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative max-w-xs">
          <Search className="w-3.5 h-3.5 text-warm-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs dark:text-white" />
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          {["all", "not_started", "in_progress", "pending_review", "completed"].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-colors ${statusFilter === s ? "bg-[#1B2D4F] text-white" : "bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700 text-warm-500"}`}>
              {s === "all" ? "All" : s.replace(/_/g, " ")}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map(task => {
          const status = STATUS_STYLES[task.status] || STATUS_STYLES.not_started;
          const assigned = staff.find((s: any) => s.id === task.assignedTo);
          return (
            <div key={task.id} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
                    <ClipboardList className="w-4 h-4 text-purple-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{task.title}</h3>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${status.bg} ${status.text}`}>{task.status.replace(/_/g, " ")}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${task.priority === "critical" ? "bg-red-50 text-red-600" : task.priority === "high" ? "bg-orange-50 text-orange-600" : task.priority === "medium" ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"}`}>{task.priority}</span>
                    </div>
                    <p className="text-[11px] text-warm-500 dark:text-slate-400 mb-2">{task.description}</p>
                    <div className="flex items-center gap-3 text-[10px] text-warm-400">
                      {task.project && <span>Project: {task.project}</span>}
                      {assigned && <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#1B2D4F] to-[#243B5D]" /><span>{assigned.name.split(" ")[0]}</span></span>}
                      {task.dueDate && <span>Due: {new Date(task.dueDate).toLocaleDateString("en-ZA")}</span>}
                    </div>
                  </div>
                </div>
                <button onClick={() => handleDelete(task.id)} className="text-warm-300 hover:text-red-500 transition-colors shrink-0">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Progress bar */}
              <div className="mt-3 flex items-center gap-3">
                <div className="flex-1 h-2 bg-warm-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#1B2D4F] to-[#C4943A] rounded-full transition-all" style={{ width: `${task.progress}%` }} />
                </div>
                <span className="text-[10px] text-warm-400 shrink-0">{task.progress}%</span>
                <input type="range" min="0" max="100" value={task.progress} onChange={e => handleProgressChange(task.id, parseInt(e.target.value))}
                  className="w-16 accent-[#C4943A]" />
              </div>

              {/* Quick actions */}
              <div className="mt-2 flex items-center gap-2">
                <select value={task.status} onChange={e => handleStatusChange(task.id, e.target.value)}
                  className="text-[10px] px-2 py-1 rounded border border-warm-200 dark:border-slate-700 bg-transparent dark:text-white">
                  {["not_started", "in_progress", "pending_review", "completed", "cancelled"].map(s => (
                    <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
                  ))}
                </select>
                <select value={task.assignedTo || ""} onChange={e => {
                  const val = e.target.value;
                  setTasks(prev => prev.map(t => t.id === task.id ? { ...t, assignedTo: val ? parseInt(val) : null } : t));
                }} className="text-[10px] px-2 py-1 rounded border border-warm-200 dark:border-slate-700 bg-transparent dark:text-white">
                  <option value="">Unassigned</option>
                  {staff.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="glass-card p-8 text-center dark:bg-slate-800 dark:border-slate-700">
            <ClipboardList className="w-8 h-8 text-warm-300 mx-auto mb-2" />
            <p className="text-sm text-slate-600 dark:text-slate-300">No tasks found</p>
          </div>
        )}
      </div>
    </div>
  );
}
