import { Shield, Check, Building2, User, Sparkles } from "lucide-react";
import { useState } from "react";

const TIERS = [
  {
    name: "Basic",
    icon: User,
    price: "Free",
    desc: "For individual consumers who want to stay informed and report counterfeit products.",
    features: [
      "Product verification access",
      "Report counterfeit products",
      "Email alerts for recalls",
      "Access to education hub",
    ],
  },
  {
    name: "Business",
    icon: Building2,
    price: "R499/month",
    desc: "For retailers, spaza shops, and small businesses who want to show they sell authentic products.",
    features: [
      "Everything in Basic",
      "PIASA Certified Business badge",
      "Listed in verified retailer directory",
      "Quarterly inspection visit",
      "Priority support hotline",
      "Marketing toolkit",
    ],
  },
  {
    name: "Enterprise",
    icon: Sparkles,
    price: "Custom",
    desc: "For manufacturers, distributors, and large retail chains with complex supply chains.",
    features: [
      "Everything in Business",
      "Dedicated account manager",
      "Monthly inspection visits",
      "Supply chain auditing",
      "Custom integration API",
      "Legal support for counterfeit cases",
      "Brand protection monitoring",
      "Executive reports & analytics",
    ],
  },
];

export default function MembershipPage() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div>
      <section className="relative py-20 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/township-aerial.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full border border-white/20 mb-6">
            <Shield className="w-4 h-4 text-[#D4A853]" />
            <span className="text-white/80 text-sm">Join the Fight</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            PIASA <span className="text-[#D4A853]">Membership</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            Join PIASA and show your customers that you are committed to selling only authentic, verified products. Choose the membership tier that fits your needs.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F1EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TIERS.map(tier => (
              <div
                key={tier.name}
                onClick={() => setSelected(selected === tier.name ? null : tier.name)}
                className={`glass-card-hover p-6 cursor-pointer ${selected === tier.name ? "ring-2 ring-[#C4943A]" : ""}`}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] rounded-xl flex items-center justify-center mb-4">
                  <tier.icon className="w-5 h-5 text-[#D4A853]" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{tier.name}</h3>
                <div className="text-2xl font-bold text-[#C4943A] my-2">{tier.price}</div>
                <p className="text-warm-500 text-sm mb-4">{tier.desc}</p>
                <ul className="space-y-2">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full mt-6 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  tier.name === "Enterprise"
                    ? "btn-navy"
                    : "bg-[#F5F1EB] text-slate-700 hover:bg-[#C4943A] hover:text-white"
                }`}>
                  {tier.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
