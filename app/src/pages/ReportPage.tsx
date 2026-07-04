import { useState } from "react";
import { AlertTriangle, MapPin, Camera, Send, Check, Loader2 } from "lucide-react";
import { trpc } from "@/providers/trpc";

export default function ReportPage() {
  const [submitted, setSubmitted] = useState(false);
  const [refNum, setRefNum] = useState("");
  const [form, setForm] = useState({
    productName: "",
    brand: "",
    category: "",
    storeName: "",
    location: "",
    description: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
  });

  const createTicket = trpc.piasa.createTicket.useMutation({
    onSuccess: (data) => {
      setRefNum(data.reference);
      setSubmitted(true);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createTicket.mutate({
      productName: form.productName,
      brand: form.brand || undefined,
      category: form.category || undefined,
      storeName: form.storeName || undefined,
      location: form.location,
      description: form.description,
      contactName: form.contactName || undefined,
      contactEmail: form.contactEmail || undefined,
      contactPhone: form.contactPhone || undefined,
      source: "public_report",
      priority: "medium",
    });
  };

  const update = (field: string, value: string) => setForm(f => ({ ...f, [field]: value }));

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F5F1EB]">
        <div className="glass-card p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-emerald-500" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Report Submitted Successfully</h2>
          <p className="text-warm-500 text-sm mb-4">Thank you for helping protect South African consumers. Your report has been sent to our ticket system and will be reviewed by our team.</p>
          <div className="bg-[#F5F1EB] rounded-lg p-3 mb-4">
            <p className="text-xs text-warm-400">Reference Number</p>
            <p className="text-lg font-bold text-[#C4943A] font-mono">{refNum}</p>
          </div>
          <p className="text-warm-400 text-xs">You can track your report using this reference number. Our inspectors will review it and take appropriate action.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="relative py-20 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/hero-bg.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full border border-white/20 mb-6">
            <AlertTriangle className="w-4 h-4 text-[#D4A853]" />
            <span className="text-white/80 text-sm">Help Keep SA Safe</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Report <span className="text-[#D4A853]">Counterfeit</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            Your report creates a ticket in our system and will be reviewed by our inspectors. Help us keep South African communities safe.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F1EB]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="glass-card p-6 space-y-5">
            <h2 className="text-lg font-bold text-slate-900">Report Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Product Name *</label>
                <input required value={form.productName} onChange={e => update("productName", e.target.value)} placeholder="e.g. Fake Nescafe Coffee" className="w-full px-3 py-2 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Brand</label>
                <input value={form.brand} onChange={e => update("brand", e.target.value)} placeholder="e.g. Nestle" className="w-full px-3 py-2 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Category *</label>
                <select required value={form.category} onChange={e => update("category", e.target.value)} className="w-full px-3 py-2 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30">
                  <option value="">Select category</option>
                  <option>Food & Beverage</option>
                  <option>Pharmaceuticals / Medicine</option>
                  <option>Cosmetics / Skincare</option>
                  <option>Electronics</option>
                  <option>Clothing / Textiles</option>
                  <option>Alcohol / Tobacco</option>
                  <option>Automotive Parts</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Store / Business Name</label>
                <input value={form.storeName} onChange={e => update("storeName", e.target.value)} placeholder="e.g. Joe's Spaza Shop" className="w-full px-3 py-2 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Location *</label>
              <div className="flex gap-2">
                <input required value={form.location} onChange={e => update("location", e.target.value)} placeholder="Address, suburb, or township" className="flex-1 px-3 py-2 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
                <button type="button" className="px-3 py-2 bg-[#F5F1EB] rounded-lg text-warm-500 hover:text-[#C4943A] transition-colors">
                  <MapPin className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Description *</label>
              <textarea required value={form.description} onChange={e => update("description", e.target.value)} rows={4} placeholder="Describe what you observed. What made you suspect this product is counterfeit?" className="w-full px-3 py-2 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30 resize-none" />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-2">Photos / Evidence</label>
              <div className="border-2 border-dashed border-warm-200 rounded-lg p-6 text-center hover:border-[#C4943A]/30 transition-colors cursor-pointer">
                <Camera className="w-8 h-8 text-warm-300 mx-auto mb-2" />
                <p className="text-warm-400 text-xs">Click to upload photos of the product and packaging</p>
              </div>
            </div>

            <div className="border-t border-warm-200 pt-4">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Your Contact Details (Optional)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Name</label>
                  <input value={form.contactName} onChange={e => update("contactName", e.target.value)} placeholder="Your name" className="w-full px-3 py-2 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
                  <input type="email" value={form.contactEmail} onChange={e => update("contactEmail", e.target.value)} placeholder="you@email.com" className="w-full px-3 py-2 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
                  <input value={form.contactPhone} onChange={e => update("contactPhone", e.target.value)} placeholder="+27..." className="w-full px-3 py-2 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30" />
                </div>
              </div>
            </div>

            <button type="submit" disabled={createTicket.isPending} className="w-full btn-gold py-3 text-base">
              {createTicket.isPending ? <><Loader2 className="w-4 h-4 inline mr-2 animate-spin" />Submitting...</> : <><Send className="w-4 h-4 inline mr-2" />Submit Report</>}
            </button>

            <p className="text-warm-400 text-xs text-center">
              You can also report via WhatsApp: <strong className="text-slate-700">+27 11 234 5678</strong> or hotline: <strong className="text-slate-700">0800 PIASA (0800 74272)</strong>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
