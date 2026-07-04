import { Link } from "react-router-dom";
import { Shield, Search, FileText, AlertTriangle, BookOpen, ChevronRight, Check, Phone, Mail, MapPin } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero with image behind blue */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/hero-bg.jpg" alt="South African township" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#1B2D4F]/95 via-[#243B5D]/90 to-[#2D4770]/85" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full border border-white/20 mb-6">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-white/80 text-sm">Protecting South African Consumers Since 2018</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Fighting<br />Counterfeits.<br /><span className="text-[#D4A853]">Protecting You.</span>
            </h1>
            <p className="text-lg text-white/80 max-w-lg leading-relaxed mt-6">
              Report counterfeit products, verify authentic goods, and help us build a safer marketplace for all South Africans.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/report" className="btn-gold text-base px-8 py-3.5">
                <AlertTriangle className="w-5 h-5 inline mr-2" />Report Counterfeit
              </Link>
              <Link to="/verify" className="px-8 py-3.5 bg-white/10 backdrop-blur text-white rounded-xl font-semibold text-base hover:bg-white/20 transition-all border border-white/20">
                <Search className="w-5 h-5 inline mr-2" />Verify Product
              </Link>
            </div>
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
              {[{v:"2,847+",l:"Counterfeits Seized"},{v:"1,240",l:"Businesses Verified"},{v:"8,932+",l:"Consumer Reports"}].map(s => (
                <div key={s.l}>
                  <div className="text-2xl font-bold text-white">{s.v}</div>
                  <div className="text-white/50 text-xs mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Township banner */}
      <section className="relative h-72 overflow-hidden">
        <img src="/township-aerial.jpg" alt="South African township aerial view" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2D4F]/80 to-[#1B2D4F]/40 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Protecting Every Community</h2>
            <p className="text-white/80 text-sm max-w-lg">From townships to cities, we work across all 9 provinces to keep counterfeit products out of South African homes.</p>
          </div>
        </div>
      </section>

      {/* Warning Signs with real images */}
      <section className="py-16 bg-[#F5F1EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900">Know the Warning Signs</h2>
            <p className="text-warm-500 text-sm mt-2 max-w-lg mx-auto">Learn to identify counterfeit and unsafe products in your local spaza shop before they harm your family.</p>
          </div>

          <div className="space-y-6 max-w-5xl mx-auto">
            {/* Card 1 */}
            <div className="glass-card overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="h-56 md:h-auto">
                  <img src="/warn-expiry.jpg" alt="Checking expiry dates on products at a South African spaza shop" className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-red-50 text-red-600 text-xs font-semibold rounded-full mb-3">CRITICAL WARNING</span>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Always Check Expiry Dates</h3>
                  <p className="text-warm-500 text-sm mb-4">Expired medicine and food can cause serious illness. Counterfeiters often repackage expired goods with new dates at spaza shops.</p>
                  <div className="grid grid-cols-2 gap-2">
                    {["Check MFG and EXP dates on every purchase","Look for smudged or handwritten stamps","Be cautious of products with no dates","Report expired goods to PIASA immediately"].map(t => (
                      <div key={t} className="flex items-start gap-1.5 text-xs text-slate-700"><Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />{t}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="glass-card overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="p-6 order-2 md:order-1">
                  <span className="inline-block px-3 py-1 bg-amber-50 text-amber-600 text-xs font-semibold rounded-full mb-3">WATCH OUT</span>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Spot Tampered Packaging</h3>
                  <p className="text-warm-500 text-sm mb-4">Counterfeit products often come in packaging that has been opened and resealed. Learn to spot broken seals and poor quality printing.</p>
                  <div className="grid grid-cols-2 gap-2">
                    {["Inspect seals — broken ones are a red flag","Look for extra tape or re-glued edges","Compare with known authentic products","Check for missing holograms or security codes"].map(t => (
                      <div key={t} className="flex items-start gap-1.5 text-xs text-slate-700"><Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />{t}</div>
                    ))}
                  </div>
                </div>
                <div className="h-56 md:h-auto order-1 md:order-2">
                  <img src="/warn-tampered.jpg" alt="Examining tampered packaging at a local spaza shop" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="glass-card overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="h-56 md:h-auto">
                  <img src="/warn-shopping.jpg" alt="Shopping safely at a local South African spaza shop" className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full mb-3">SHOP SMART</span>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Shop Safely at Spaza Shops</h3>
                  <p className="text-warm-500 text-sm mb-4">Whether you are shopping at a mall, a local spaza shop, or online — the same rules apply. Trust your instincts and verify before you buy.</p>
                  <div className="grid grid-cols-2 gap-2">
                    {["Buy from trusted, licensed retailers only","Keep your receipt as proof of purchase","Be wary of prices that seem too good","Use our Verify tool before buying expensive items"].map(t => (
                      <div key={t} className="flex items-start gap-1.5 text-xs text-slate-700"><Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />{t}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-6">
            <Link to="/education" className="inline-flex items-center gap-1 text-sm text-[#C4943A] hover:text-[#A67A2E] font-medium transition-colors">
              <BookOpen className="w-4 h-4" /> Visit our full Education Hub for more <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How PIASA Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900">How PIASA Works</h2>
            <p className="text-warm-500 text-sm mt-2">From spotting a counterfeit to seeing it removed — four simple steps.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{step:"01",icon:Search,title:"Spot a Counterfeit",desc:"Identify a fake, unsafe, or suspicious product or business."},{step:"02",icon:FileText,title:"Submit a Report",desc:"Use our one-page reporting tool with GPS and evidence upload."},{step:"03",icon:Shield,title:"We Investigate",desc:"Our inspectors verify and take immediate enforcement action."},{step:"04",icon:AlertTriangle,title:"Track Progress",desc:"Receive updates on your case until it is resolved."}].map(item => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="glass-card p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-5 h-5 text-[#D4A853]" />
                  </div>
                  <div className="text-[10px] font-bold text-[#C4943A] uppercase tracking-wider mb-1">Step {item.step}</div>
                  <h3 className="text-slate-900 font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-warm-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1B2D4F]/90 to-[#243B5D]/90" />
        <div className="absolute inset-0 opacity-20">
          <img src="/township-aerial.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">See Something Suspicious?</h2>
          <p className="text-white/80 mb-8 max-w-lg mx-auto text-sm">Your report can save lives. Counterfeit products pose serious health risks to you and your community.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/report" className="btn-gold text-base px-8 py-3.5">
              <AlertTriangle className="w-5 h-5 inline mr-2" />Report Now
            </Link>
            <Link to="/education" className="px-8 py-3.5 bg-white/10 text-white rounded-xl font-semibold hover:bg-white/20 transition-all border border-white/20 text-base">
              <BookOpen className="w-5 h-5 inline mr-2" />Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 bg-[#F5F1EB]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[{icon:Phone,label:"Hotline",value:"+27 11 234 5678"},{icon:Mail,label:"Email",value:"info@piasa.org.za"},{icon:MapPin,label:"Head Office",value:"42 Mandela Drive, Sandton"}].map(c => (
              <div key={c.label} className="glass-card p-5 flex items-center gap-4">
                <div className="w-10 h-10 bg-[#FDF3D7] rounded-lg flex items-center justify-center shrink-0">
                  <c.icon className="w-5 h-5 text-[#C4943A]" />
                </div>
                <div>
                  <div className="text-xs text-warm-500">{c.label}</div>
                  <div className="text-sm font-semibold text-slate-800">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
