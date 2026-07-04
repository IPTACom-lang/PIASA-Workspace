import { useState } from "react";
import { Shield, Lock, Loader2, Eye, EyeOff, AlertCircle, WifiOff } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Client-side staff database for when backend is unavailable
const STAFF_DB = [
  { id: 1, username: "joachim.moobi", password: "director2024", name: "Joachim Moobi", role: "Director", department: "Executive", email: "joachim@piasa.org.za", phone: "+27 11 234 5671", photoUrl: "/team-joachim.jpg", vipTier: "executive", isActive: "active" },
  { id: 2, username: "thabo.masenya", password: "ceo2024", name: "Thabo Baby Masenya", role: "Chief Executive Officer", department: "Executive", email: "thabo@piasa.org.za", phone: "+27 11 234 5672", photoUrl: "/team-thabo.jpg", vipTier: "executive", isActive: "active" },
  { id: 3, username: "mokoto.monnye", password: "cfo2024", name: "Mokoto Prince Monnye", role: "Chief Financial Officer", department: "Finance", email: "mokoto@piasa.org.za", phone: "+27 11 234 5673", photoUrl: "/team-mokoto.jpg", vipTier: "executive", isActive: "active" },
  { id: 4, username: "tumelo.morosi", password: "cio2024", name: "Tumelo Morosi", role: "Chief Information Officer", department: "Technology", email: "tumelo@piasa.org.za", phone: "+27 11 234 5674", photoUrl: "/team-tumelo.jpg", vipTier: "manager", isActive: "active" },
  { id: 5, username: "linda.kuna", password: "admin2024", name: "Linda Kuna", role: "Head of Administration", department: "Administration", email: "linda@piasa.org.za", phone: "+27 11 234 5675", photoUrl: "/team-linda.jpg", vipTier: "manager", isActive: "active" },
  { id: 6, username: "samuel.mabitsela", password: "inspector2024", name: "Samuel Mpho Mabitsela", role: "Chief Inspector", department: "Field Operations", email: "samuel@piasa.org.za", phone: "+27 11 234 5676", photoUrl: "/team-samuel.jpg", vipTier: "staff", isActive: "active" },
  { id: 7, username: "william.mathaba", password: "compliance2024", name: "William Mathaba", role: "Compliance Officer", department: "Compliance", email: "william@piasa.org.za", phone: "+27 11 234 5677", photoUrl: "/team-william.jpg", vipTier: "staff", isActive: "active" },
  { id: 8, username: "tshepo.maake", password: "marketing2024", name: "Tshepo Maake", role: "Marketing Team", department: "Marketing", email: "tshepo@piasa.org.za", phone: "+27 11 234 5678", photoUrl: "/team-tshepo.jpg", vipTier: "staff", isActive: "active" },
];

function localLogin(username: string, password: string) {
  const member = STAFF_DB.find(s => s.username === username.toLowerCase().trim());
  if (!member) throw new Error("Invalid username or password");
  if (member.isActive !== "active") throw new Error("Account is not active");
  if (member.password !== password) throw new Error("Invalid username or password");
  const { password: _, ...withoutPw } = member;
  return withoutPw;
}

export default function WorkspacePage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      try {
        const user = localLogin(username, password);
        localStorage.setItem("piasa_staff", JSON.stringify(user));
        setLoading(false);
        navigate("/dashboard");
      } catch (err: any) {
        setLoading(false);
        setError(err.message || "Invalid username or password");
      }
    }, 800);
  };

  const QUICK_LOGINS = [
    { label: "Director", user: "joachim.moobi", pass: "director2024" },
    { label: "CEO", user: "thabo.masenya", pass: "ceo2024" },
    { label: "CFO", user: "mokoto.monnye", pass: "cfo2024" },
    { label: "Inspector", user: "samuel.mabitsela", pass: "inspector2024" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img src="/hero-bg.jpg" alt="" className="w-full h-full object-cover" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Offline badge */}
        <div className="mb-4 flex items-center justify-center gap-2 px-3 py-1.5 bg-amber-500/20 border border-amber-500/30 rounded-full">
          <WifiOff className="w-3 h-3 text-amber-400" />
          <span className="text-[10px] text-amber-300 font-medium">Offline Mode — All data stored locally</span>
        </div>

        <div className="glass-card p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-[#D4A853]" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">PIASA Workspace</h1>
            <p className="text-warm-500 text-sm mt-1">Staff Login Portal</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 text-xs rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="e.g. joachim.moobi"
                className="w-full px-4 py-3 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 pr-10 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-400 hover:text-warm-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-gold py-3 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Logging in...</>
              ) : (
                <><Lock className="w-4 h-4" /> Login</>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-warm-200">
            <p className="text-[10px] text-warm-400 text-center uppercase tracking-wider mb-3">Quick Login</p>
            <div className="grid grid-cols-2 gap-2">
              {QUICK_LOGINS.map(q => (
                <button
                  key={q.label}
                  onClick={() => { setUsername(q.user); setPassword(q.pass); }}
                  className="text-xs px-3 py-2 bg-[#F5F1EB] rounded-lg hover:bg-[#C4943A] hover:text-white transition-colors text-slate-700"
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-white/40 text-xs mt-4">
          <a href="#/" className="hover:text-white/60 transition-colors">Back to Public Website</a>
        </p>
      </div>
    </div>
  );
}
