import { Phone, Mail, MapPin, Clock, Send, Loader2, Check } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1500);
  };

  return (
    <div>
      <section className="relative py-20 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/hero-bg.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Contact <span className="text-[#D4A853]">Us</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            Have a question, concern, or want to partner with us? Reach out to the PIASA team.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F1EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-4">
              {[
                { icon: Phone, title: "Hotline", lines: ["+27 11 234 5678", "0800 PIASA (0800 74272)"] },
                { icon: Mail, title: "Email", lines: ["info@piasa.org.za", "reports@piasa.org.za"] },
                { icon: MapPin, title: "Head Office", lines: ["42 Mandela Drive, Sandton", "Johannesburg, 2196"] },
                { icon: Clock, title: "Office Hours", lines: ["Monday - Friday: 08:00 - 17:00", "Saturday: 09:00 - 13:00"] },
              ].map(item => (
                <div key={item.title} className="glass-card p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 bg-[#FDF3D7] rounded-lg flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-[#C4943A]" />
                    </div>
                    <h3 className="font-semibold text-slate-900 text-sm">{item.title}</h3>
                  </div>
                  {item.lines.map(l => <p key={l} className="text-warm-500 text-xs ml-12">{l}</p>)}
                </div>
              ))}
            </div>

            <div className="lg:col-span-2">
              {sent ? (
                <div className="glass-card p-8 text-center">
                  <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-emerald-500" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-2">Message Sent</h2>
                  <p className="text-warm-500 text-sm">Thank you for contacting us. We will respond within 24-48 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
                  <h2 className="text-lg font-bold text-slate-900 mb-2">Send us a Message</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Name *</label>
                      <input required className="w-full px-3 py-2.5 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Email *</label>
                      <input type="email" required className="w-full px-3 py-2.5 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Subject *</label>
                    <input required className="w-full px-3 py-2.5 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Message *</label>
                    <textarea required rows={5} className="w-full px-3 py-2.5 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30 resize-none" />
                  </div>
                  <button type="submit" disabled={sending} className="btn-gold px-6 py-2.5 text-sm">
                    {sending ? <><Loader2 className="w-4 h-4 inline mr-2 animate-spin" />Sending...</> : <><Send className="w-4 h-4 inline mr-2" />Send Message</>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
