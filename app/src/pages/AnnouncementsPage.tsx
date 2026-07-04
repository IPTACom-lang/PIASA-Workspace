import { useState } from "react";
import { Megaphone, Pin, Clock, Plus, X, Crown } from "lucide-react";

const INITIAL_ANNOUNCEMENTS = [
  { id: 1, title: "Q2 Results Announcement", content: "We achieved 94% of our quarterly targets. Great work team! Revenue exceeded projections by 8%.", author: "Joachim Moobi", department: "Executive", date: "2024-06-28", pinned: true, priority: "high" },
  { id: 2, title: "New Anti-Counterfeit Legislation", content: "The updated Consumer Protection Act amendments have been signed into law. Training sessions will be scheduled next week.", author: "William Mathaba", department: "Compliance", date: "2024-06-27", pinned: true, priority: "high" },
  { id: 3, title: "Office Closure - Public Holiday", content: "The office will be closed on July 1st for the public holiday. Emergency contact numbers remain active.", author: "Linda Kuna", department: "Administration", date: "2024-06-26", pinned: false, priority: "normal" },
  { id: 4, title: "Security Update Required", content: "All staff must update their passwords by Friday. IT will send individual instructions.", author: "Mokoto Monnye", department: "Technology", date: "2024-06-25", pinned: false, priority: "high" },
  { id: 5, title: "Team Building Event", content: "Annual team building retreat scheduled for August 15-16 at Sun City Resort. Registration opens Monday.", author: "Tshepo Maake", department: "Marketing", date: "2024-06-24", pinned: false, priority: "normal" },
];

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", priority: "normal" });
  const user = JSON.parse(localStorage.getItem("piasa_staff") || "{}");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setAnnouncements(prev => [{ id: Date.now(), ...form, author: user.name, department: user.department, date: new Date().toISOString().split("T")[0], pinned: false }, ...prev]);
    setShowForm(false);
    setForm({ title: "", content: "", priority: "normal" });
  };

  const togglePin = (id: number) => {
    setAnnouncements(prev => prev.map(a => a.id === id ? { ...a, pinned: !a.pinned } : a));
  };

  const sorted = [...announcements].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return (
    <div className="space-y-5 max-w-[900px] mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div><h1 className="text-lg font-bold text-slate-900 dark:text-white">Company Announcements</h1><p className="text-xs text-slate-400">{announcements.length} announcements</p></div>
        <button onClick={() => setShowForm(!showForm)} className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#1B2D4F] to-[#2B4D7F] text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-900/20">{showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />} {showForm ? "Cancel" : "New Announcement"}</button>
      </div>
      {showForm && (
        <form onSubmit={handleCreate} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/40 p-4 space-y-3">
          <input required placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white font-medium" />
          <textarea required placeholder="Content..." value={form.content} onChange={e => setForm({...form, content: e.target.value})} rows={3} className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
          <div className="flex items-center gap-3">
            <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value})} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white">
              <option value="normal">Normal</option><option value="high">High Priority</option>
            </select>
            <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-600">Publish</button>
          </div>
        </form>
      )}
      <div className="space-y-3">
        {sorted.map(a => (
          <div key={a.id} className={`bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border ${a.pinned ? "border-amber-300/60 dark:border-amber-600/40" : "border-white/40 dark:border-slate-700/40"} p-5`}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                {a.pinned && <Pin className="w-3.5 h-3.5 text-amber-500" />}
                {a.priority === "high" && <span className="px-1.5 py-0.5 rounded-full bg-red-50 text-red-600 text-[9px] font-bold">URGENT</span>}
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{a.title}</h3>
              </div>
              <button onClick={() => togglePin(a.id)} className="text-slate-400 hover:text-amber-500 transition-colors"><Pin className={`w-3.5 h-3.5 ${a.pinned ? "text-amber-500 fill-amber-500" : ""}`} /></button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mb-3 leading-relaxed">{a.content}</p>
            <div className="flex items-center gap-3 text-[10px] text-slate-400">
              <span className="font-medium text-slate-500">{a.author}</span>
              <span>{a.department}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(a.date).toLocaleDateString("en-ZA")}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
