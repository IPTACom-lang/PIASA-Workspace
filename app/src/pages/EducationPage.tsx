import { BookOpen, AlertTriangle, Check, ChevronRight, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const GUIDES = [
  {
    title: "How to Spot Fake Medicines",
    desc: "Counterfeit medicines are one of the most dangerous forms of fake goods. Learn to identify suspicious packaging, incorrect dosages, and missing safety seals on pharmaceutical products.",
    tips: [
      "Check for a SAHPRA registration number on the packaging",
      "Look for holographic seals and tamper-evident features",
      "Verify the expiry date has not been altered or reprinted",
      "Compare pill colour, shape, and markings with known authentic versions",
      "Be wary of prices significantly lower than usual",
    ],
  },
  {
    title: "Identifying Counterfeit Electronics",
    desc: "Fake electronics can overheat, catch fire, or deliver electric shocks. This guide covers phones, chargers, batteries, and accessories commonly counterfeited in South Africa.",
    tips: [
      "Check for NRCS (National Regulator for Compulsory Specifications) approval marks",
      "Inspect build quality — fakes often feel lighter and flimsier",
      "Verify serial numbers on the manufacturer's website",
      "Avoid buying from unofficial street vendors or unknown online sellers",
      "Test charging speeds and battery performance against specifications",
    ],
  },
  {
    title: "Cosmetics & Skincare Safety",
    desc: "Counterfeit beauty products often contain harmful chemicals like mercury, lead, and hydroquinone. Protect your skin and health with these verification tips.",
    tips: [
      "Buy only from authorised retailers or pharmacies",
      "Check batch codes against manufacturer databases",
      "Inspect packaging for spelling errors or poor printing",
      "Be cautious of 'too good to be true' discounts on luxury brands",
      "Check for proper ingredient labelling in English",
    ],
  },
  {
    title: "Safe Spaza Shop Shopping",
    desc: "Spaza shops are convenient but can sometimes stock counterfeit or expired goods. Learn how to shop safely while supporting local businesses.",
    tips: [
      "Always check expiry dates on food and medicine",
      "Inspect packaging for tears, resealing, or damage",
      "Buy branded goods from known, trusted shops",
      "Keep receipts for any products you buy",
      "Report suspicious products to PIASA immediately",
    ],
  },
  {
    title: "Food & Beverage Authentication",
    desc: "Counterfeit food products can cause serious illness. From cooking oil to baby formula, learn how to verify that what you are eating is genuine and safe.",
    tips: [
      "Check for SABS (South African Bureau of Standards) marks",
      "Inspect labels for proper nutritional information",
      "Look for tamper-evident seals on beverages",
      "Verify best-before dates are not smudged or altered",
      "Report any unusual taste, smell, or appearance immediately",
    ],
  },
  {
    title: "Clothing & Textile Verification",
    desc: "Fake designer clothing and textiles are widespread. Learn how to distinguish authentic brands from counterfeits and avoid being scammed.",
    tips: [
      "Check stitching quality — fakes often have loose threads",
      "Verify labels and care instructions are properly printed",
      "Compare logos and fonts with official brand websites",
      "Feel the fabric — counterfeits often use cheaper materials",
      "Buy from authorised retailers or brand stores when possible",
    ],
  },
];

export default function EducationPage() {
  return (
    <div>
      <section className="relative py-20 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/warn-expiry.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full border border-white/20 mb-6">
            <BookOpen className="w-4 h-4 text-[#D4A853]" />
            <span className="text-white/80 text-sm">Learn to Protect Yourself</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Education <span className="text-[#D4A853]">Hub</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            Free guides and resources to help you identify counterfeit products and keep your family safe.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F1EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {GUIDES.map((guide, i) => (
              <div key={i} className="glass-card-hover overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] rounded-lg flex items-center justify-center shrink-0">
                      <Shield className="w-4 h-4 text-[#D4A853]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{guide.title}</h3>
                      <p className="text-warm-500 text-sm leading-relaxed mb-4">{guide.desc}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {guide.tips.map((tip, j) => (
                          <div key={j} className="flex items-start gap-2 text-xs text-slate-700">
                            <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <div className="glass-card p-6 inline-block">
              <AlertTriangle className="w-8 h-8 text-[#C4943A] mx-auto mb-3" />
              <h3 className="font-semibold text-slate-900 mb-2">Spotted Something Suspicious?</h3>
              <p className="text-warm-500 text-sm mb-4">If you have encountered a counterfeit product, report it to us immediately.</p>
              <Link to="/report" className="btn-gold text-sm px-6 py-2.5 inline-flex items-center gap-2">
                Report Now <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
