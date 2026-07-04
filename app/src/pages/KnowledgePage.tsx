import { useState } from "react";
import { BookOpen, Search, FileText, Video, ExternalLink, Clock, Star, Tag } from "lucide-react";

const ARTICLES = [
  { id: 1, title: "How to Identify Counterfeit Baby Formula", category: "Field Guide", type: "document", author: "Samuel Mabitsela", updated: "2024-06-15", views: 342, isPinned: true, tags: ["infant", "health", "field"] },
  { id: 2, title: "Barcode Verification Procedures", category: "Procedures", type: "document", author: "Tumelo Morosi", updated: "2024-06-20", views: 215, isPinned: true, tags: ["technology", "verification"] },
  { id: 3, title: "SARS Cooperation Protocol", category: "Compliance", type: "document", author: "William Mathaba", updated: "2024-06-10", views: 189, isPinned: false, tags: ["legal", "enforcement"] },
  { id: 4, title: "Consumer Awareness Campaign Guide", category: "Marketing", type: "video", author: "Tshepo Maake", updated: "2024-06-25", views: 156, isPinned: false, tags: ["education", "community"] },
  { id: 5, title: "Evidence Collection Standards", category: "Field Guide", type: "document", author: "Samuel Mabitsela", updated: "2024-05-28", views: 278, isPinned: false, tags: ["field", "legal"] },
  { id: 6, title: "IT Security Policy 2024", category: "IT", type: "document", author: "Tumelo Morosi", updated: "2024-06-28", views: 124, isPinned: false, tags: ["security", "policy"] },
  { id: 7, title: "Financial Reporting Guidelines", category: "Finance", type: "document", author: "Mokoto Monnye", updated: "2024-06-18", views: 98, isPinned: false, tags: ["finance", "reporting"] },
  { id: 8, title: "Onboarding New Inspectors", category: "HR", type: "video", author: "Linda Kuna", updated: "2024-06-22", views: 67, isPinned: false, tags: ["training", "hr"] },
];

const CATEGORIES = ["All", "Field Guide", "Procedures", "Compliance", "Marketing", "IT", "Finance", "HR"];

export default function KnowledgePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = ARTICLES.filter(a => {
    const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.tags.some(t => t.includes(search.toLowerCase()));
    const matchesCategory = category === "All" || a.category === category;
    return matchesSearch && matchesCategory;
  });

  const pinned = filtered.filter(a => a.isPinned);
  const regular = filtered.filter(a => !a.isPinned);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Knowledge Base</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400">{ARTICLES.length} articles and guides</p>
        </div>
        <button className="px-3 py-2 rounded-xl bg-[#1B2D4F] text-white text-xs font-medium flex items-center gap-2 hover:bg-[#243B5D] transition-colors">
          <BookOpen className="w-3.5 h-3.5" /> New Article
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-3.5 h-3.5 text-warm-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-colors ${category === c ? "bg-[#1B2D4F] text-white" : "bg-white dark:bg-slate-800 border border-warm-200 dark:border-slate-700 text-warm-500"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Pinned Articles */}
      {pinned.length > 0 && (
        <div>
          <h3 className="text-[10px] font-bold text-warm-400 uppercase tracking-wider mb-2">Pinned</h3>
          <div className="grid md:grid-cols-2 gap-3">
            {pinned.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      )}

      {/* Regular Articles */}
      <div>
        <h3 className="text-[10px] font-bold text-warm-400 uppercase tracking-wider mb-2">All Articles</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {regular.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
        {regular.length === 0 && pinned.length === 0 && (
          <div className="glass-card p-8 text-center dark:bg-slate-800 dark:border-slate-700">
            <BookOpen className="w-8 h-8 text-warm-300 mx-auto mb-2" />
            <p className="text-sm text-slate-600 dark:text-slate-300">No articles found</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ArticleCard({ article }: { article: typeof ARTICLES[0] }) {
  return (
    <div className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer group">
      <div className="flex items-start justify-between mb-2">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${article.type === "video" ? "bg-purple-50" : "bg-blue-50"}`}>
          {article.type === "video" ? <Video className="w-4 h-4 text-purple-500" /> : <FileText className="w-4 h-4 text-blue-500" />}
        </div>
        <div className="flex items-center gap-1">
          {article.isPinned && <Star className="w-3 h-3 text-amber-400 fill-amber-400" />}
          <ExternalLink className="w-3 h-3 text-warm-300 group-hover:text-[#C4943A] transition-colors" />
        </div>
      </div>
      <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-1 group-hover:text-[#C4943A] transition-colors">{article.title}</h4>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#F5F1EB] dark:bg-slate-700 text-warm-500 dark:text-slate-300 font-medium">{article.category}</span>
      </div>
      <div className="flex items-center justify-between text-[10px] text-warm-400">
        <span>{article.author}</span>
        <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" /> {new Date(article.updated).toLocaleDateString("en-ZA")}</span>
      </div>
      <div className="flex items-center gap-1 mt-2">
        {article.tags.map(tag => (
          <span key={tag} className="text-[8px] px-1.5 py-0.5 rounded bg-warm-50 dark:bg-slate-700 text-warm-400 flex items-center gap-0.5">
            <Tag className="w-2 h-2" /> {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
