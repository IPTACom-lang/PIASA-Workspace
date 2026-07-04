import { useState } from "react";
import { FolderOpen, FileText, Image, FileSpreadsheet, Download, Trash2, Plus, Upload, X, Search } from "lucide-react";

const INITIAL_FILES = [
  { id: 1, name: "Q2 Financial Report.pdf", type: "PDF", size: "2.4 MB", uploadedBy: "Tumelo Morosi", department: "Finance", uploadedAt: "2024-06-28" },
  { id: 2, name: "Security Audit 2024.docx", type: "DOCX", size: "1.8 MB", uploadedBy: "Mokoto Monnye", department: "Technology", uploadedAt: "2024-06-27" },
  { id: 3, name: "Field Inspection Photos.zip", type: "ZIP", size: "45.2 MB", uploadedBy: "Samuel Mabitsela", department: "Field Operations", uploadedAt: "2024-06-26" },
  { id: 4, name: "Staff Contact List.xlsx", type: "XLSX", size: "156 KB", uploadedBy: "Linda Kuna", department: "Administration", uploadedAt: "2024-06-25" },
  { id: 5, name: "Brand Guidelines.pdf", type: "PDF", size: "5.1 MB", uploadedBy: "Tshepo Maake", department: "Marketing", uploadedAt: "2024-06-24" },
  { id: 6, name: "Compliance Checklist.docx", type: "DOCX", size: "890 KB", uploadedBy: "William Mathaba", department: "Compliance", uploadedAt: "2024-06-23" },
  { id: 7, name: "Server Config Backup.zip", type: "ZIP", size: "12.4 MB", uploadedBy: "Mokoto Monnye", department: "Technology", uploadedAt: "2024-06-22" },
  { id: 8, name: "Annual Budget 2024.xlsx", type: "XLSX", size: "2.1 MB", uploadedBy: "Tumelo Morosi", department: "Finance", uploadedAt: "2024-06-20" },
];

const TYPE_ICONS: Record<string, typeof FileText> = {
  PDF: FileText,
  DOCX: FileText,
  XLSX: FileSpreadsheet,
  ZIP: FolderOpen,
};

const TYPE_COLORS: Record<string, string> = {
  PDF: "bg-red-50 text-red-500",
  DOCX: "bg-blue-50 text-blue-500",
  XLSX: "bg-emerald-50 text-emerald-500",
  ZIP: "bg-amber-50 text-amber-500",
};

export default function FilesPage() {
  const [files, setFiles] = useState(INITIAL_FILES);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [showUpload, setShowUpload] = useState(false);
  const [newFileName, setNewFileName] = useState("");

  const handleDelete = (id: number) => {
    if (confirm("Delete this file?")) {
      setFiles(prev => prev.filter(f => f.id !== id));
    }
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName.trim()) return;
    const ext = newFileName.split(".").pop()?.toUpperCase() || "PDF";
    const type = ["PDF", "DOCX", "XLSX", "ZIP"].includes(ext) ? ext : "PDF";
    const newFile = {
      id: Date.now(),
      name: newFileName,
      type,
      size: `${(Math.random() * 10 + 0.5).toFixed(1)} MB`,
      uploadedBy: "You",
      department: "General",
      uploadedAt: new Date().toISOString().split("T")[0],
    };
    setFiles(prev => [newFile, ...prev]);
    setNewFileName("");
    setShowUpload(false);
  };

  const filtered = files.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "all" || f.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Files</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">{files.length} files in storage</p>
        </div>
        <button onClick={() => setShowUpload(!showUpload)} className="px-3 py-2 rounded-xl bg-[#1B2D4F] text-white text-xs font-medium flex items-center gap-2 hover:bg-[#243B5D]">
          {showUpload ? <X className="w-3.5 h-3.5" /> : <Upload className="w-3.5 h-3.5" />}
          {showUpload ? "Cancel" : "Upload"}
        </button>
      </div>

      {showUpload && (
        <form onSubmit={handleUpload} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 flex items-center gap-3">
          <input type="text" placeholder="Enter file name (e.g. report.pdf)" value={newFileName} onChange={e => setNewFileName(e.target.value)}
            className="flex-1 text-xs px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white" />
          <button type="submit" className="px-4 py-2 rounded-lg bg-[#1B2D4F] text-white text-xs font-medium hover:bg-[#243B5D]">Upload</button>
        </form>
      )}

      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative max-w-xs">
          <Search className="w-3.5 h-3.5 text-warm-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search files..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs dark:text-white" />
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          {["all", "PDF", "DOCX", "XLSX", "ZIP"].map(t => (
            <button key={t} onClick={() => setTypeFilter(t)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-colors ${typeFilter === t ? "bg-[#1B2D4F] text-white" : "bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700 text-warm-500"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map(file => {
          const Icon = TYPE_ICONS[file.type] || FileText;
          const color = TYPE_COLORS[file.type] || "bg-warm-50 text-warm-500";
          return (
            <div key={file.id} className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">{file.name}</h3>
                <div className="flex items-center gap-3 text-[10px] text-warm-400">
                  <span>{file.type}</span>
                  <span>{file.size}</span>
                  <span>{file.department}</span>
                  <span>By: {file.uploadedBy}</span>
                  <span>{new Date(file.uploadedAt).toLocaleDateString("en-ZA")}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">
                  <Download className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(file.id)} className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="glass-card p-8 text-center dark:bg-slate-800 dark:border-slate-700">
            <FolderOpen className="w-8 h-8 text-warm-300 mx-auto mb-2" />
            <p className="text-sm text-slate-600 dark:text-slate-300">No files found</p>
          </div>
        )}
      </div>
    </div>
  );
}
