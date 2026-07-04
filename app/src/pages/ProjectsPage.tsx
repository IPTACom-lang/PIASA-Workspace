import { useState } from "react";
import { Briefcase, Plus, Search, X, CheckCircle, AlertTriangle, MoreHorizontal } from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";
import { addActivity } from "@/lib/localData";

const STATUS_STYLES: Record<string, { bg: string; text: string; icon: typeof CheckCircle }> = {
  "On Track": { bg: "bg-emerald-50", text: "text-emerald-600", icon: CheckCircle },
  "At Risk": { bg: "bg-amber-50", text: "text-amber-600", icon: AlertTriangle },
  "Delayed": { bg: "bg-red-50", text: "text-red-600", icon: AlertTriangle },
};

export default function ProjectsPage() {
  const [projects, setProjects] = useDataStore<any[]>("projects");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", department: "Technology", lead: "", status: "On Track" });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newProject = {
      id: Date.now(),
      ...form,
      progress: 0,
    };
    setProjects(prev => [newProject, ...prev]);
    addActivity("PROJECT_CREATED", "project", `Created: ${form.name}`);
    setShowForm(false);
    setForm({ name: "", description: "", department: "Technology", lead: "", status: "On Track" });
  };

  const handleProgressUpdate = (id: number, progress: number) => {
    setProjects(prev => prev.map(p => {
      if (p.id !== id) return p;
      const status = progress >= 90 ? "On Track" : progress >= 50 ? "On Track" : progress >= 30 ? "At Risk" : "Delayed";
      return { ...p, progress, status };
    }));
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this project?")) {
      setProjects(prev => prev.filter(p => p.id !== id));
      addActivity("PROJECT_DELETED", "project", "Project deleted", id);
    }
  };

  const filtered = projects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || p.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Projects</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">{projects.length} active projects</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="px-3 py-2 rounded-xl bg-[#1B2D4F] text-white text-xs font-medium flex items-center gap-2 hover:bg-[#243B5D]">
          {showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {showForm ? "Cancel" : "New Project"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Create New Project</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <input required placeholder="Project name" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white col-span-full md:col-span-2" />
            <input placeholder="Department" value={form.department} onChange={e => setForm({...form, department: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white col-span-full" rows={2} />
            <input placeholder="Project Lead" value={form.lead} onChange={e => setForm({...form, lead: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
            <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}
              className="text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white">
              <option>On Track</option>
              <option>At Risk</option>
              <option>Delayed</option>
            </select>
          </div>
          <button type="submit" className="px-4 py-2 rounded-lg bg-[#1B2D4F] text-white text-xs font-medium hover:bg-[#243B5D]">Create Project</button>
        </form>
      )}

      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative max-w-xs">
          <Search className="w-3.5 h-3.5 text-warm-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search projects..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs dark:text-white" />
        </div>
        <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700">
          {["all", "On Track", "At Risk", "Delayed"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${filter === f ? "bg-[#1B2D4F] text-white" : "text-warm-500 hover:text-slate-700"}`}>
              {f === "all" ? "All" : f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(project => {
          const status = STATUS_STYLES[project.status] || STATUS_STYLES["On Track"];
          const StatusIcon = status.icon;
          return (
            <div key={project.id} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-9 h-9 rounded-lg ${status.bg} flex items-center justify-center`}>
                  <Briefcase className={`w-4 h-4 ${status.text}`} />
                </div>
                <div className="flex items-center gap-1">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${status.bg} ${status.text} flex items-center gap-1`}>
                    <StatusIcon className="w-3 h-3" /> {project.status}
                  </span>
                  <button onClick={() => handleDelete(project.id)} className="p-1 text-warm-300 hover:text-red-500 transition-colors">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{project.name}</h3>
              <p className="text-[11px] text-warm-500 dark:text-slate-400 mb-3 line-clamp-2">{project.description}</p>

              <div className="mb-3">
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <span className="text-warm-400">Progress</span>
                  <span className="font-bold text-slate-700 dark:text-slate-200">{project.progress}%</span>
                </div>
                <input type="range" min="0" max="100" value={project.progress}
                  onChange={e => handleProgressUpdate(project.id, parseInt(e.target.value))}
                  className="w-full accent-[#C4943A] h-1.5" />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-warm-100 dark:border-slate-700 text-[10px] text-warm-400">
                <span>{project.lead || "Unassigned"}</span>
                <span>{project.department}</span>
              </div>
            </div>
          );
        })}
      </div>
      {filtered.length === 0 && (
        <div className="glass-card p-8 text-center dark:bg-slate-800 dark:border-slate-700">
          <Briefcase className="w-8 h-8 text-warm-300 mx-auto mb-2" />
          <p className="text-sm text-slate-600 dark:text-slate-300">No projects found</p>
        </div>
      )}
    </div>
  );
}
