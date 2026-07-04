import { Eye, FileText, Download } from "lucide-react";

const REPORTS = [
  { title: "PIASA Annual Report 2023-2024", size: "4.2 MB", date: "March 2024" },
  { title: "Counterfeit Seizures Q1 2024", size: "1.8 MB", date: "April 2024" },
  { title: "Consumer Impact Assessment 2023", size: "2.5 MB", date: "December 2023" },
  { title: "Inspector Field Operations Report", size: "3.1 MB", date: "February 2024" },
  { title: "Financial Statements FY2023-2024", size: "1.5 MB", date: "May 2024" },
];

const STATS = [
  { label: "Total Reports Processed", value: "8,932" },
  { label: "Products Seized (2024)", value: "12,847" },
  { label: "Businesses Certified", value: "1,240" },
  { label: "Inspector Raids Conducted", value: "3,156" },
  { label: "Provinces Covered", value: "9/9" },
  { label: "Consumer Education Sessions", value: "420" },
];

export default function TransparencyPage() {
  return (
    <div>
      <section className="relative py-20 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/township-aerial.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full border border-white/20 mb-6">
            <Eye className="w-4 h-4 text-[#D4A853]" />
            <span className="text-white/80 text-sm">Open & Accountable</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Transparency <span className="text-[#D4A853]">Portal</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            PIASA is committed to full transparency. Access our reports, statistics, and operational data.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F1EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900">Impact at a Glance</h2>
            <p className="text-warm-500 text-sm mt-2">Our operations by the numbers (updated monthly)</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {STATS.map(s => (
              <div key={s.label} className="glass-card p-5 text-center">
                <div className="text-2xl font-bold text-[#C4943A]">{s.value}</div>
                <div className="text-warm-500 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Public Reports</h2>
            <p className="text-warm-500 text-sm mt-1">Download our latest reports and publications</p>
          </div>
          <div className="space-y-3 max-w-3xl mx-auto">
            {REPORTS.map(r => (
              <div key={r.title} className="glass-card-hover p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#FDF3D7] rounded-lg flex items-center justify-center">
                    <FileText className="w-4 h-4 text-[#C4943A]" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900 text-sm">{r.title}</h3>
                    <p className="text-warm-400 text-xs">{r.size} &middot; Published {r.date}</p>
                  </div>
                </div>
                <button className="p-2 text-warm-400 hover:text-[#C4943A] transition-colors">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
