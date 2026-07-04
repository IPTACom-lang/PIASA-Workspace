import { Shield, Award, Users, Target, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const TEAM = [
  { name: "Joachim Moobi", role: "Director", image: "/team-joachim.jpg", bio: "Founding director with 15+ years in product safety and regulatory compliance across Southern Africa." },
  { name: "Thabo Baby Masenya", role: "Chief Executive Officer", image: "/team-thabo.jpg", bio: "Leads PIASA's strategic vision and operations, driving nationwide counterfeit prevention initiatives." },
  { name: "Mokoto Prince Monnye", role: "Chief Financial Officer", image: "/team-mokoto.jpg", bio: "Oversees financial planning, funding, and resource allocation across all PIASA programmes." },
  { name: "Tumelo Morosi", role: "Chief Information Officer", image: "/team-tumelo.jpg", bio: "Architects PIASA's digital infrastructure, data systems, and technology partnerships." },
  { name: "Linda Kuna", role: "Head of Administration", image: "/team-linda.jpg", bio: "Manages internal operations, HR, and ensures smooth day-to-day running of the organisation." },
  { name: "Samuel Mpho Mabitsela", role: "Chief Inspector", image: "/team-samuel.jpg", bio: "Leads field inspection teams, conducting raids and verifying product authenticity nationwide." },
  { name: "William Mathaba", role: "Compliance Officer", image: "/team-william.jpg", bio: "Ensures all PIASA activities meet regulatory standards and manages legal compliance frameworks." },
  { name: "Tshepo Maake", role: "Marketing Team", image: "/team-tshepo.jpg", bio: "Drives public awareness campaigns, community outreach, and digital marketing initiatives." },
];

const VALUES = [
  { icon: Shield, title: "Integrity", desc: "We uphold the highest ethical standards in every inspection and interaction." },
  { icon: Target, title: "Impact", desc: "Measurable results that reduce counterfeit products in South African communities." },
  { icon: Users, title: "Community", desc: "Working alongside citizens, businesses, and government to protect everyone." },
  { icon: Award, title: "Excellence", desc: "Continuous improvement in our methods, technology, and partnerships." },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/township-aerial.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full border border-white/20 mb-6">
            <Shield className="w-4 h-4 text-[#D4A853]" />
            <span className="text-white/80 text-sm">Established 2018</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            About <span className="text-[#D4A853]">PIASA</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            The Product Integrity Association of South Africa (PIASA) is a non-profit organisation dedicated to protecting consumers from counterfeit and unsafe products. We operate across all nine provinces, working with communities, law enforcement, and industry partners.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-card p-8">
              <div className="w-12 h-12 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] rounded-xl flex items-center justify-center mb-4">
                <Target className="w-5 h-5 text-[#D4A853]" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Our Mission</h2>
              <p className="text-warm-500 text-sm leading-relaxed">
                To eliminate counterfeit products from the South African marketplace through education, verification, enforcement, and community engagement — ensuring every consumer can shop with confidence, from spaza shops to supermarkets.
              </p>
            </div>
            <div className="glass-card p-8">
              <div className="w-12 h-12 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] rounded-xl flex items-center justify-center mb-4">
                <Award className="w-5 h-5 text-[#D4A853]" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Our Vision</h2>
              <p className="text-warm-500 text-sm leading-relaxed">
                A South Africa where counterfeit products are virtually eliminated, where every consumer is empowered to verify authenticity, and where businesses thrive in a fair, transparent marketplace free from illicit trade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-[#F5F1EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900">Our Core Values</h2>
            <p className="text-warm-500 text-sm mt-2 max-w-lg mx-auto">The principles that guide every decision we make.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(v => (
              <div key={v.title} className="glass-card p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] rounded-xl flex items-center justify-center mx-auto mb-3">
                  <v.icon className="w-5 h-5 text-[#D4A853]" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">{v.title}</h3>
                <p className="text-warm-500 text-xs leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900">Meet Our Leadership Team</h2>
            <p className="text-warm-500 text-sm mt-2 max-w-lg mx-auto">Dedicated professionals protecting South African consumers.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map(member => (
              <div key={member.name} className="glass-card-hover overflow-hidden text-center p-6">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden ring-2 ring-[#C4943A]/20">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-semibold text-slate-900 text-sm">{member.name}</h3>
                <p className="text-[#C4943A] text-xs font-medium mb-2">{member.role}</p>
                <p className="text-warm-500 text-xs leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/hero-bg.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Want to Join Our Mission?</h2>
          <p className="text-white/70 mb-6 text-sm">We are always looking for passionate individuals to help protect South African consumers.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/careers" className="btn-gold px-6 py-3">View Careers <ChevronRight className="w-4 h-4 inline" /></Link>
            <Link to="/contact" className="px-6 py-3 bg-white/10 text-white rounded-xl font-semibold hover:bg-white/20 transition-all border border-white/20 text-sm">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
