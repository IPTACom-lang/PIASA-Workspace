import { useState, useEffect, useRef } from "react";
import { Outlet, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Shield, LayoutDashboard, ClipboardList, TicketCheck, CalendarDays,
  Users, BarChart3, FolderOpen, Bell, Settings, LogOut, ChevronLeft,
  ChevronRight, Crown, Star, UserCheck, Search, Sun, Moon, Briefcase,
  Activity, CheckCircle, Building2, Clock, Calendar, BookOpen, Package,
  FolderKanban, Wallet, ShoppingCart, Monitor, FileArchive, PieChart,
  Brain, ShieldCheck, Megaphone, TrendingUp, Sparkles, Command, X,
  MessageSquare, Video, Mail, ChevronDown, Zap, Globe
} from "lucide-react";
import { useDataStore } from "@/hooks/useDataStore";
import { detectRole, ROLE_CONFIG, SIDEBAR_ITEMS, type UserRole } from "@/lib/roles";

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard, ClipboardList, FolderKanban, TicketCheck, CalendarDays,
  CheckCircle, Users, Building2, UserCheck, Calendar, Clock, TrendingUp,
  Wallet, ShoppingCart, Package, Monitor, FolderOpen, BookOpen, BarChart3,
  PieChart, Brain, ShieldCheck, Megaphone, Settings, Activity, FileArchive,
};

interface StaffUser {
  id: number; username: string; name: string; role: string;
  department: string; vipTier: string; photoUrl: string | null;
}

export default function WorkspaceLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState<StaffUser | null>(null);
  const [userRole, setUserRole] = useState<UserRole>("employee");
  const [showSearch, setShowSearch] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [aiQuery, setAiQuery] = useState("");
  const [aiMessages, setAiMessages] = useState<{role: string; text: string}[]>([
    { role: "ai", text: "Hello! I'm PIASA AI Assistant. I can help you with tasks, tickets, reports, and more. What would you like to do today?" }
  ]);
  const [notifications, setNotifications] = useDataStore<any[]>("notifications");
  const [tasks] = useDataStore<any[]>("tasks");
  const [tickets] = useDataStore<any[]>("tickets");
  const navigate = useNavigate();
  const location = useLocation();
  const aiEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem("piasa_staff");
    if (!stored) { navigate("/workspace"); return; }
    const u = JSON.parse(stored);
    setUser(u);
    setUserRole(detectRole(u.department, u.role));
  }, [navigate]);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => { aiEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [aiMessages]);

  if (!user) return null;

  const roleConfig = ROLE_CONFIG[userRole];
  const unreadCount = notifications.filter(n => n.isRead === "no").length;

  const handleLogout = () => {
    localStorage.removeItem("piasa_staff");
    navigate("/workspace");
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: "yes" })));
  };

  const handleAISend = () => {
    if (!aiQuery.trim()) return;
    const userMsg = aiQuery.trim();
    setAiMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setAiQuery("");
    setTimeout(() => {
      const responses = [
        `I found ${tasks.length} tasks and ${tickets.length} tickets in the system. Would you like me to summarize the critical items?`,
        "Based on current data, I recommend prioritizing the escalated tickets and reviewing pending approvals.",
        "I've analyzed the workflow. Your team's productivity is at 87%. I suggest focusing on the overdue tasks first.",
        "I can generate a report on department performance. Which department would you like to analyze?",
        "There are 2 VIP escalated tickets that require immediate attention. Should I prioritize those?",
      ];
      setAiMessages(prev => [...prev, { role: "ai", text: responses[Math.floor(Math.random() * responses.length)] }]);
    }, 800);
  };

  // Search results
  const searchResults = searchQuery.length > 1 ? [
    ...tasks.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase())).map(t => ({ type: "Task", title: t.title, link: "/workspace/tasks" })),
    ...tickets.filter(t => t.productName.toLowerCase().includes(searchQuery.toLowerCase())).map(t => ({ type: "Ticket", title: t.reference + " - " + t.productName, link: "/workspace/tickets" })),
  ].slice(0, 8) : [];

  // Filter sidebar by role
  const filteredSidebar = SIDEBAR_ITEMS.map(group => ({
    ...group,
    items: group.items.filter(item => item.roles.includes(userRole)),
  })).filter(group => group.items.length > 0);

  return (
    <div className={`min-h-screen flex ${darkMode ? "dark" : ""}`}>
      {/* Glassmorphism bg */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
      <div className="fixed inset-0 -z-10 opacity-30 dark:opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(59,130,246,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(139,92,246,0.08) 0%, transparent 50%)" }} />

      {/* Sidebar */}
      <aside className={`${collapsed ? "w-[72px]" : "w-[260px]"} shrink-0 bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/60 dark:border-slate-700/40 flex flex-col transition-all duration-300 z-40`}>
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-4 border-b border-slate-200/60 dark:border-slate-700/40">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1B2D4F] to-[#3B5B8D] flex items-center justify-center shrink-0 shadow-lg shadow-blue-900/20">
            <Shield className="w-5 h-5 text-[#D4A853]" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <span className="font-bold text-slate-900 dark:text-white text-sm block truncate tracking-tight">PIASA Workspace</span>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-medium">Enterprise OS</span>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2.5 scrollbar-thin">
          {filteredSidebar.map((group, gi) => (
            <div key={gi} className="mb-1">
              {!collapsed && group.section && (
                <p className="px-3 pt-3 pb-1.5 text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.15em]">{group.section}</p>
              )}
              {collapsed && group.section && <div className="pt-2" />}
              {group.items.map(item => {
                const Icon = ICON_MAP[item.icon] || LayoutDashboard;
                return (
                  <NavLink key={item.to} to={item.to}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition-all duration-200 group ${
                        isActive
                          ? "bg-gradient-to-r from-[#1B2D4F] to-[#2B4D7F] text-white shadow-lg shadow-blue-900/20 dark:from-[#243B5D] dark:to-[#1B2D4F]"
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white"
                      } ${collapsed ? "justify-center" : ""}`
                    }>
                    <Icon className="w-[18px] h-[18px] shrink-0 transition-transform group-hover:scale-110" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                    {!collapsed && item.to === "/workspace/tickets" && tickets.filter((t: any) => t.status === "new").length > 0 && (
                      <span className="ml-auto text-[9px] bg-red-500 text-white px-1.5 py-0.5 rounded-full font-bold">{tickets.filter((t: any) => t.status === "new").length}</span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}

          {/* AI Assistant shortcut */}
          <div className="mt-2">
            {!collapsed && <p className="px-3 pt-3 pb-1.5 text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.15em]">AI</p>}
            <button onClick={() => setShowAI(!showAI)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition-all group text-violet-600 dark:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-950/30 ${collapsed ? "justify-center" : ""}`}>
              <Sparkles className="w-[18px] h-[18px] shrink-0" />
              {!collapsed && <span className="truncate">AI Assistant</span>}
            </button>
          </div>
        </nav>

        {/* Bottom */}
        <div className="border-t border-slate-200/60 dark:border-slate-700/40 p-2.5 space-y-1">
          <button onClick={() => setDarkMode(!darkMode)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-all ${collapsed ? "justify-center" : ""}`}>
            {darkMode ? <Sun className="w-[18px] h-[18px] shrink-0" /> : <Moon className="w-[18px] h-[18px] shrink-0" />}
            {!collapsed && <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>}
          </button>
          <button onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all ${collapsed ? "justify-center" : ""}`}>
            <LogOut className="w-[18px] h-[18px] shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
          <button onClick={() => setCollapsed(!collapsed)}
            className={`w-full flex items-center gap-3 px-3 py-1 rounded-xl text-xs text-slate-400 hover:text-slate-600 transition-all ${collapsed ? "justify-center" : ""}`}>
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-700/40 flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-4 flex-1">
            {/* Global Search */}
            <div className="relative max-w-md flex-1">
              <div className="relative">
                <Command className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" placeholder="Search anything... (Ctrl+K)"
                  onFocus={() => setShowSearch(true)}
                  value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-10 py-2 rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-slate-100/60 dark:bg-slate-800/60 text-xs dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all" />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-slate-400 border border-slate-300 dark:border-slate-600 px-1 rounded">⌘K</span>
              </div>
              {/* Search Dropdown */}
              {showSearch && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xl z-50 overflow-hidden">
                  <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 dark:border-slate-700">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {searchResults.length > 0 ? `${searchResults.length} results` : "Start typing to search..."}
                    </span>
                    <button onClick={() => { setShowSearch(false); setSearchQuery(""); }} className="text-slate-400 hover:text-slate-600"><X className="w-3.5 h-3.5" /></button>
                  </div>
                  {searchResults.map((r, i) => (
                    <button key={i} onClick={() => { navigate(r.link); setShowSearch(false); setSearchQuery(""); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors text-left">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${r.type === "Task" ? "bg-purple-50 text-purple-600" : "bg-blue-50 text-blue-600"}`}>{r.type}</span>
                      <span className="text-xs text-slate-700 dark:text-slate-200 truncate">{r.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Role Badge */}
            <div className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${roleConfig.bg} ${roleConfig.border}`}>
              <Crown className={`w-3 h-3 ${roleConfig.color}`} />
              <span className={`text-[9px] font-bold tracking-wider ${roleConfig.color}`}>{roleConfig.label}</span>
            </div>

            {/* Quick Actions */}
            <button onClick={() => setShowAI(true)} className="p-2 rounded-xl text-slate-400 hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-950/30 transition-all relative" title="AI Assistant">
              <Sparkles className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-xl text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all" title="Team Chat">
              <MessageSquare className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-xl text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-all" title="Calendar">
              <Calendar className="w-4 h-4" />
            </button>

            {/* Notifications */}
            <div className="relative">
              <button onClick={() => setShowNotif(!showNotif)} className="p-2 rounded-xl text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/30 transition-all relative">
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-slate-900" />}
              </button>
              {showNotif && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xl z-50 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">Notifications</span>
                    <button onClick={markAllRead} className="text-[10px] text-blue-500 hover:text-blue-600 font-medium">Mark all read</button>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.slice(0, 6).map(n => (
                      <div key={n.id} className={`px-4 py-2.5 border-b border-slate-50 dark:border-slate-700/50 ${n.isRead === "no" ? "bg-blue-50/40 dark:bg-blue-950/20" : ""}`}>
                        <p className={`text-[11px] ${n.isRead === "no" ? "font-medium text-slate-800 dark:text-white" : "text-slate-600 dark:text-slate-300"}`}>{n.title}</p>
                        <p className="text-[10px] text-slate-400">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button onClick={() => setShowProfile(!showProfile)} className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1B2D4F] to-[#3B5B8D] flex items-center justify-center shadow-md">
                  <span className="text-white text-xs font-bold">{user.name[0]}</span>
                </div>
                <div className="hidden lg:block text-left">
                  <div className="text-[11px] font-semibold text-slate-800 dark:text-white leading-tight">{user.name}</div>
                  <div className="text-[9px] text-slate-400 leading-tight">{user.role}</div>
                </div>
                <ChevronDown className="w-3 h-3 text-slate-400 hidden lg:block" />
              </button>
              {showProfile && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xl z-50 overflow-hidden">
                  <div className="p-3 border-b border-slate-100 dark:border-slate-700">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{user.name}</p>
                    <p className="text-[10px] text-slate-400">{user.email}</p>
                    <div className={`mt-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full border ${roleConfig.bg} ${roleConfig.border}`}>
                      <Crown className={`w-2.5 h-2.5 ${roleConfig.color}`} />
                      <span className={`text-[8px] font-bold ${roleConfig.color}`}>{roleConfig.label}</span>
                    </div>
                  </div>
                  <button onClick={() => { navigate("/workspace/settings"); setShowProfile(false); }} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <Settings className="w-3.5 h-3.5" /> Settings
                  </button>
                  <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                    <LogOut className="w-3.5 h-3.5" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>

      {/* AI Assistant Panel */}
      {showAI && (
        <div className="fixed right-4 bottom-4 w-[380px] max-h-[500px] bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl z-50 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-700 bg-gradient-to-r from-violet-500 to-purple-600">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-xs font-bold text-white">PIASA AI Assistant</span>
            </div>
            <button onClick={() => setShowAI(false)} className="text-white/80 hover:text-white"><X className="w-4 h-4" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {aiMessages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] px-3 py-2 rounded-xl text-xs ${m.role === "user" ? "bg-blue-500 text-white" : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200"}`}>
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={aiEndRef} />
          </div>
          <div className="p-3 border-t border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-2">
              <input type="text" value={aiQuery} onChange={e => setAiQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && handleAISend()}
                placeholder="Ask me anything..." className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/30" />
              <button onClick={handleAISend} className="p-2 rounded-xl bg-violet-500 text-white hover:bg-violet-600 transition-colors">
                <Zap className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Click outside to close dropdowns */}
      {(showSearch || showNotif || showProfile) && (
        <div className="fixed inset-0 z-30" onClick={() => { setShowSearch(false); setShowNotif(false); setShowProfile(false); }} />
      )}
    </div>
  );
}
