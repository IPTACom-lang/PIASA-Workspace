import { useEffect, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
  Shield,
  LayoutDashboard,
  FileText,
  Settings,
  BarChart3,
} from "lucide-react";

const menuItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/reports", label: "Reports", icon: FileText },
  { path: "/analytics", label: "Analytics", icon: BarChart3 },
  { path: "/settings", label: "Settings", icon: Settings },
];

export function AuthLayout({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/login");
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F1EB]">
        <div className="text-warm-500 text-sm">Loading...</div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F5F1EB] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-warm-200 shrink-0">
        <div className="h-16 flex items-center gap-2 px-4 border-b border-warm-200">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] flex items-center justify-center">
            <Shield className="w-4 h-4 text-[#D4A853]" />
          </div>
          <div>
            <span className="font-bold text-slate-900 text-sm">PIASA</span>
            <span className="text-[9px] text-warm-500 block uppercase tracking-wider">Workspace</span>
          </div>
        </div>
        <nav className="p-3 space-y-1">
          {menuItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                location.pathname === item.path
                  ? "bg-[#1B2D4F] text-white"
                  : "text-slate-600 hover:bg-[#F5F1EB]"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
