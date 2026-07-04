import { Briefcase, MapPin, Clock, ChevronRight, Shield } from "lucide-react";
import { useState } from "react";

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
}

const JOBS: Job[] = [
  {
    id: "INS-001",
    title: "Senior Product Inspector",
    department: "Field Operations",
    location: "Johannesburg, Gauteng",
    type: "Full-time",
    description: "Lead field inspections across Gauteng province, identifying counterfeit products and gathering evidence for enforcement action. You'll work closely with SAPS and customs officials on raids and investigations.",
    requirements: [
      "3+ years experience in product inspection, quality control, or law enforcement",
      "Knowledge of consumer protection legislation",
      "Valid driver's licence and willingness to travel",
      "Attention to detail and strong report-writing skills",
    ],
  },
  {
    id: "INS-002",
    title: "Field Inspector - Western Cape",
    department: "Field Operations",
    location: "Cape Town, Western Cape",
    type: "Full-time",
    description: "Conduct inspections of retailers, warehouses, and markets across the Western Cape. Identify counterfeit goods, document evidence, and support legal proceedings.",
    requirements: [
      "2+ years in inspection, compliance, or related field",
      "Familiarity with Western Cape retail landscape",
      "Bilingual (English and Afrikaans/Xhosa preferred)",
      "Physical fitness for warehouse and market inspections",
    ],
  },
  {
    id: "TECH-001",
    title: "Forensic Analyst - Product Authentication",
    department: "Laboratory Services",
    location: "Pretoria, Gauteng",
    type: "Full-time",
    description: "Analyse suspected counterfeit products in our forensic laboratory. Use chemical testing, microscopy, and spectroscopy to determine product authenticity and identify dangerous contaminants.",
    requirements: [
      "BSc in Chemistry, Biochemistry, or Forensic Science",
      "Experience with analytical instruments (GC-MS, FTIR, HPLC)",
      "Strong analytical and documentation skills",
      "Ability to present findings in court if required",
    ],
  },
  {
    id: "LEGAL-001",
    title: "Legal Advisor - Intellectual Property",
    department: "Legal",
    location: "Sandton, Johannesburg",
    type: "Full-time",
    description: "Provide legal counsel on intellectual property matters, counterfeit enforcement, and consumer protection cases. Represent PIASA in legal proceedings and liaise with the NPA.",
    requirements: [
      "LLB degree with admission as an attorney or advocate",
      "3+ years experience in IP law or criminal litigation",
      "Knowledge of Counterfeit Goods Act and Consumer Protection Act",
      "Strong negotiation and advocacy skills",
    ],
  },
  {
    id: "COMM-001",
    title: "Community Outreach Coordinator",
    department: "Marketing & Communications",
    location: "Durban, KwaZulu-Natal",
    type: "Full-time",
    description: "Develop and implement community education programmes across KZN. Run workshops in townships, schools, and community centres to teach people how to identify counterfeit products.",
    requirements: [
      "Degree in Communications, Social Work, or Community Development",
      "Experience running community programmes in South Africa",
      "Excellent presentation and facilitation skills",
      "Fluent in isiZulu and English",
    ],
  },
  {
    id: "DATA-001",
    title: "Data Analyst - Counterfeit Intelligence",
    department: "Information Technology",
    location: "Sandton, Johannesburg (Hybrid)",
    type: "Full-time",
    description: "Analyse counterfeit trends, build predictive models, and create intelligence reports to guide enforcement operations. Work with our CIO to develop data-driven counterfeit detection systems.",
    requirements: [
      "Degree in Data Science, Statistics, Computer Science, or related field",
      "Proficiency in Python, SQL, and data visualisation tools",
      "Experience with machine learning models",
      "Strong problem-solving and communication skills",
    ],
  },
];

export default function CareersPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div>
      <section className="relative py-20 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/township-aerial.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full border border-white/20 mb-6">
            <Briefcase className="w-4 h-4 text-[#D4A853]" />
            <span className="text-white/80 text-sm">Join Our Team</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Careers at <span className="text-[#D4A853]">PIASA</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            Help us protect South African consumers. We are looking for passionate individuals to join our mission.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F1EB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {JOBS.map(job => (
              <div key={job.id} className="glass-card-hover overflow-hidden">
                <div
                  className="p-5 cursor-pointer flex items-start justify-between gap-4"
                  onClick={() => setExpanded(expanded === job.id ? null : job.id)}
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-slate-900">{job.title}</h3>
                      <span className="px-2 py-0.5 bg-[#1B2D4F] text-white text-[10px] font-semibold rounded-full">{job.department}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-warm-500">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
                      <span>Ref: {job.id}</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-warm-400 shrink-0 transition-transform ${expanded === job.id ? "rotate-90" : ""}`} />
                </div>
                {expanded === job.id && (
                  <div className="px-5 pb-5 border-t border-warm-200 pt-4">
                    <p className="text-warm-500 text-sm leading-relaxed mb-4">{job.description}</p>
                    <h4 className="text-sm font-semibold text-slate-800 mb-2">Requirements:</h4>
                    <ul className="space-y-1.5 mb-4">
                      {job.requirements.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <Shield className="w-3.5 h-3.5 text-[#C4943A] shrink-0 mt-0.5" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    <button className="btn-gold text-sm px-5 py-2">Apply Now</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
