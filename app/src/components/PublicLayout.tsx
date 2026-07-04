import { Outlet, Link } from "react-router-dom";
import { useState } from "react";
import { Shield, Menu, X } from "lucide-react";

const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Education", href: "/education" },
  { label: "Verify", href: "/verify" },
  { label: "Scan", href: "/scan" },
  { label: "Report", href: "/report" },
  { label: "SA Articles", href: "/sa-articles" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F1EB]">
      <nav className="sticky top-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#D4A853]" />
            </div>
            <div className="leading-tight">
              <span className="font-bold text-slate-900 text-sm block">PIASA</span>
              <span className="text-[9px] text-warm-500 uppercase tracking-wider">Product Integrity SA</span>
            </div>
          </Link>
          <div className="hidden lg:flex items-center gap-5">
            {NAV.map(n => (
              <Link key={n.href} to={n.href} className="text-slate-600 hover:text-[#C4943A] text-sm font-medium transition-colors">{n.label}</Link>
            ))}
            <Link to="/workspace" className="btn-navy text-xs px-4 py-2">Staff Login</Link>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-warm-200 px-4 py-3 space-y-2">
            {NAV.map(n => (
              <Link key={n.href} to={n.href} onClick={() => setMenuOpen(false)} className="block text-slate-600 py-2 text-sm">{n.label}</Link>
            ))}
            <Link to="/workspace" onClick={() => setMenuOpen(false)} className="block btn-navy text-center text-xs py-2">Staff Login</Link>
          </div>
        )}
      </nav>

      <main id="main-content">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-warm-200">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] flex items-center justify-center">
                  <Shield className="w-4 h-4 text-[#D4A853]" />
                </div>
                <div>
                  <span className="font-bold text-slate-900 text-sm block">PIASA</span>
                  <span className="text-[8px] text-warm-500 uppercase tracking-wider">Product Integrity SA</span>
                </div>
              </div>
              <p className="text-warm-500 text-xs leading-relaxed">Protecting South African consumers through product integrity verification and counterfeit prevention.</p>
            </div>
            <div>
              <h4 className="text-slate-800 font-semibold mb-3 text-sm">Quick Links</h4>
              <div className="space-y-1.5">
                {[{l:"About Us",h:"/about"},{l:"Services",h:"/services"},{l:"Verify Product",h:"/verify"},{l:"Membership",h:"/membership"}].map(l => (
                  <Link key={l.h} to={l.h} className="block text-warm-500 hover:text-[#C4943A] text-xs transition-colors">{l.l}</Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-slate-800 font-semibold mb-3 text-sm">Resources</h4>
              <div className="space-y-1.5">
                {[{l:"Education",h:"/education"},{l:"SA Articles",h:"/sa-articles"},{l:"Verify Inspector",h:"/verify-inspector"},{l:"Careers",h:"/careers"}].map(l => (
                  <Link key={l.h} to={l.h} className="block text-warm-500 hover:text-[#C4943A] text-xs transition-colors">{l.l}</Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-slate-800 font-semibold mb-3 text-sm">Contact</h4>
              <div className="space-y-1.5 text-xs text-warm-500">
                <p>42 Mandela Drive, Sandton<br />Johannesburg, 2196</p>
                <p>+27 11 234 5678</p>
                <p>info@piasa.org.za</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center text-warm-400 text-xs mt-8 pt-6 border-t border-warm-200">
            <span>&copy; {new Date().getFullYear()} Product Integrity Association of South Africa. All rights reserved.</span>
            <div className="flex gap-4">
              <Link to="/privacy" className="hover:text-[#C4943A] transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-[#C4943A] transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
