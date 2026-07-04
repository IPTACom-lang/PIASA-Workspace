import { Shield, Search, FileText, BookOpen, Award, Building2, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const SERVICES = [
  {
    icon: Search,
    title: "Product Verification",
    desc: "Verify the authenticity of any product using our barcode scanner, serial number lookup, or visual inspection guides. Our database covers thousands of brands registered in South Africa.",
    link: "/scan",
    cta: "Scan a Product",
  },
  {
    icon: FileText,
    title: "Counterfeit Reporting",
    desc: "Report counterfeit products, suspicious businesses, or unsafe goods directly to our inspectors. Upload photos, share GPS location, and track the progress of your report in real time.",
    link: "/report",
    cta: "Submit a Report",
  },
  {
    icon: Shield,
    title: "Business Certification",
    desc: "Apply for PIASA certification to show your customers that your business sells only authentic, verified products. Certified businesses receive a digital badge and marketing support.",
    link: "/membership",
    cta: "Get Certified",
  },
  {
    icon: BookOpen,
    title: "Consumer Education",
    desc: "Access free resources, guides, and workshops to learn how to spot counterfeit products. Our education hub covers everything from medicines to electronics to cosmetics.",
    link: "/education",
    cta: "Learn More",
  },
  {
    icon: Award,
    title: "Inspector Training",
    desc: "We train and accredit product inspectors across all nine provinces. Our certification programme equips inspectors with the skills to identify counterfeit goods and gather evidence for prosecution.",
    link: "/careers",
    cta: "Become an Inspector",
  },
  {
    icon: Building2,
    title: "Corporate Partnerships",
    desc: "Partner with PIASA to protect your brand. We work with manufacturers, distributors, and retailers to monitor supply chains, investigate counterfeiting operations, and take legal action.",
    link: "/contact",
    cta: "Partner With Us",
  },
];

export default function ServicesPage() {
  return (
    <div>
      <section className="relative py-20 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/township-aerial.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full border border-white/20 mb-6">
            <Shield className="w-4 h-4 text-[#D4A853]" />
            <span className="text-white/80 text-sm">What We Offer</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Our <span className="text-[#D4A853]">Services</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            Comprehensive solutions to combat counterfeit products and protect South African consumers, businesses, and communities.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F1EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map(s => (
              <div key={s.title} className="glass-card-hover p-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] rounded-xl flex items-center justify-center mb-4">
                  <s.icon className="w-5 h-5 text-[#D4A853]" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-warm-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                <Link to={s.link} className="inline-flex items-center gap-1 text-sm text-[#C4943A] hover:text-[#A67A2E] font-medium transition-colors">
                  {s.cta} <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
