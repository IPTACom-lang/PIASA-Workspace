import { useState } from "react";
import { Newspaper, ExternalLink, Filter, Calendar, Tag, Video, Image } from "lucide-react";

interface Article {
  id: number;
  title: string;
  summary: string;
  sourceHandle: string;
  sourceName: string;
  sourceUrl: string;
  date: string;
  category: string;
  tags: string[];
  hasVideo: boolean;
  hasImage: boolean;
}

const ARTICLES: Article[] = [
  {
    id: 1,
    title: "Fake barcodes found on ice-lollies destined for spaza shops across Tshwane",
    summary: "Dr Nasiphi Moya (City of Tshwane MMC) discovered fake barcodes illegally created and placed on hundreds of ice-lollies destined for spaza shops across the city. This was uncovered during a by-law enforcement operation as part of the #ReASpana campaign, which aims to root out counterfeit and expired goods from informal retailers.",
    sourceHandle: "@nasiphim",
    sourceName: "Dr Nasiphi Moya on X",
    sourceUrl: "https://x.com/nasiphim/status/1862503744895701062",
    date: "2024-11-29",
    category: "Spaza Shops",
    tags: ["Tshwane", "Fake Barcodes", "Ice-lollies", "Spaza Shops"],
    hasVideo: true,
    hasImage: false,
  },
  {
    id: 2,
    title: "Gauteng police uncover fake alcohol manufacturing plant in Westonaria",
    summary: "eNCA reports that Gauteng police have uncovered a fake alcohol manufacturing plant in Westonaria. Authorities seized several drums of counterfeit spirits, including vodka and whiskey, along with boxes of packaged liquor ready for distribution. The video report shows the scale of the operation and the equipment used to produce fake branded alcohol.",
    sourceHandle: "eNCAnews",
    sourceName: "eNCA on Facebook",
    sourceUrl: "https://www.facebook.com/watch/?v=1805353333649486",
    date: "2025-03-13",
    category: "Fake Alcohol",
    tags: ["Westonaria", "Gauteng", "Counterfeit Alcohol", "Police Raid"],
    hasVideo: true,
    hasImage: false,
  },
  {
    id: 3,
    title: "Seven foreign nationals arrested in Ogies, Mpumalanga for manufacturing counterfeit alcohol",
    summary: "Seven foreign nationals have been arrested in Ogies, Mpumalanga, for allegedly manufacturing counterfeit alcohol. They will also face charges related to being in South Africa illegally and are expected to appear before the Ogies Magistrate's Court. This forms part of ongoing SAPS operations targeting counterfeit goods manufacturing across the province.",
    sourceHandle: "@maetsebane",
    sourceName: "Commander on X",
    sourceUrl: "https://x.com/maetsebane/status/2070947176394391574",
    date: "2026-06-27",
    category: "Fake Alcohol",
    tags: ["Mpumalanga", "Ogies", "Arrests", "Counterfeit Alcohol"],
    hasVideo: false,
    hasImage: true,
  },
  {
    id: 4,
    title: "Hundreds of counterfeit clothing items confiscated in Marabastad, Pretoria",
    summary: "Dr Nasiphi Moya led a by-law enforcement operation in Marabastad confiscating counterfeit goods on sale. The operation was joined by the South African Revenue Service (SARS) Customs Unit. Hundreds of counterfeit clothing items were seized from vendors in the area as part of the City's #ReASpana Service Delivery Programme.",
    sourceHandle: "@nasiphim",
    sourceName: "Dr Nasiphi Moya on X",
    sourceUrl: "https://x.com/nasiphim/status/2070857364400459914",
    date: "2026-06-27",
    category: "Raids",
    tags: ["Marabastad", "Pretoria", "Counterfeit Clothing", "SARS", "Tshwane"],
    hasVideo: true,
    hasImage: true,
  },
  {
    id: 5,
    title: "Counterfeit Bafana Bafana jerseys seized during Marabastad enforcement operation",
    summary: "Counterfeit Bafana Bafana jerseys were among the items confiscated during a by-law enforcement operation in Marabastad. Dr Nasiphi Moya, alongside the SARS Customs Unit, led the operation. The MMC urged citizens to support Bafana Bafana with authentic jerseys only. The confiscation highlights how counterfeiters exploit popular sports merchandise.",
    sourceHandle: "@nasiphim",
    sourceName: "Dr Nasiphi Moya on X",
    sourceUrl: "https://x.com/nasiphim/status/2070864733159280754",
    date: "2026-06-27",
    category: "Raids",
    tags: ["Marabastad", "Bafana Bafana", "Counterfeit Jerseys", "SARS"],
    hasVideo: true,
    hasImage: true,
  },
  {
    id: 6,
    title: "Counterfeit Bafana Bafana jerseys among fake clothing items confiscated in Marabastad operation",
    summary: "ZA News Flash reports that counterfeit Bafana Bafana jerseys were among hundreds of fake clothing items confiscated during a by-law enforcement operation in Marabastad on Saturday. The operation targeted vendors selling counterfeit branded goods in the busy Pretoria trading hub.",
    sourceHandle: "@ZANewsFlash",
    sourceName: "Sihle Mavuso / ZA News Flash on X",
    sourceUrl: "https://x.com/ZANewsFlash/status/2071165249881833729",
    date: "2026-06-28",
    category: "Raids",
    tags: ["Marabastad", "Bafana Bafana", "Counterfeit Clothing"],
    hasVideo: false,
    hasImage: true,
  },
  {
    id: 7,
    title: "SAPS seizes counterfeit goods worth MORE THAN R100 MILLION at Bellville Shopping Complex within a week",
    summary: "The South African Police Service's National and Western Cape Counterfeit and Illicit Goods Units seized counterfeit goods worth more than R100 million at a shopping complex in Bellville within one week. The first operation seized R98 million worth of goods, followed by a second operation on June 16, 2026 that targeted more than 40 shops and seized an additional R10 million in high-end counterfeit branded clothing, shoes, bags, watches, sunglasses, caps and branded packaging. The multidisciplinary team comprised SAPS, Cape Town Metropolitan Police, City of Cape Town Law Enforcement and brand protectors.",
    sourceHandle: "@Abramjee",
    sourceName: "Yusuf Abramjee on X",
    sourceUrl: "https://x.com/Abramjee/status/2066869526910640206",
    date: "2026-06-16",
    category: "Raids",
    tags: ["Bellville", "Cape Town", "SAPS", "R100 Million", "Counterfeit Goods"],
    hasVideo: true,
    hasImage: true,
  },
  {
    id: 8,
    title: "SAPS seizes over R17 million in counterfeit goods during nationwide April 2026 crackdowns",
    summary: "The South African Police Service, supported by various law enforcement partners, seized counterfeit and illicit goods worth more than R17 million during nationwide crackdowns conducted in April 2026. 33 takedown operations were executed across the Free State, Gauteng, KwaZulu-Natal, Mpumalanga and the Western Cape. Police confiscated branded clothing, sports apparel, cellphone accessories, toys, pharmaceuticals, consumables, counterfeit liquor, and illicit cigarettes. 16 suspects were arrested — nine for contravening the Immigration Act, five for violating the Counterfeit Goods Act, and two for offences linked to the Liquor Act. SAPS warned that counterfeit goods pose significant dangers to consumers and the economy.",
    sourceHandle: "@Abramjee",
    sourceName: "Yusuf Abramjee on X",
    sourceUrl: "https://x.com/Abramjee/status/2053010335829770341",
    date: "2026-04-30",
    category: "National Operations",
    tags: ["SAPS", "Nationwide", "R17 Million", "Counterfeit Goods", "Arrests"],
    hasVideo: false,
    hasImage: true,
  },
  {
    id: 9,
    title: "Joint operation inspects spaza shop compliance in Sunnyside, Pretoria",
    summary: "Dr Nasiphi Moya joined TMPD Safety and SAPS for a joint operation to inspect the compliance of shop vendors in Sunnyside, Pretoria. The operation focused on ensuring the quality and integrity of food sold by establishments is in line with the law. The MMC stated they will not tolerate counterfeit food products being sold to consumers.",
    sourceHandle: "@nasiphim",
    sourceName: "Dr Nasiphi Moya on X",
    sourceUrl: "https://x.com/nasiphim/status/1852294166673301587",
    date: "2024-11-01",
    category: "Spaza Shops",
    tags: ["Sunnyside", "Pretoria", "Spaza Shops", "TMPD", "SAPS", "Food Safety"],
    hasVideo: false,
    hasImage: true,
  },
  {
    id: 10,
    title: "Video: Fake Coca Cola stickers placed on poisonous counterfeit drinks",
    summary: "A video shows an illegal foreigner putting branded Coca Cola stickers on a poisonous fake drink. This practice is reportedly continuing even after South African children died from fake goods sold in 2023. The post highlights concerns about counterfeit beverages being sold in communities with fake branding to deceive consumers.",
    sourceHandle: "@PSAFLIVE",
    sourceName: "PSAFLIVE on X",
    sourceUrl: "https://x.com/PSAFLIVE/status/1753696312434798676",
    date: "2024-02-03",
    category: "Fake Beverages",
    tags: ["Counterfeit Drinks", "Coca Cola", "Fake Labels", "Consumer Poisoning"],
    hasVideo: true,
    hasImage: false,
  },
  {
    id: 11,
    title: "Mamelodi businesses shut down, expired goods confiscated in compliance operation",
    summary: "By-law enforcement teams inspected businesses for compliance in Mamelodi, Pretoria. Fines were issued for multiple contraventions, expired goods were confiscated, and some businesses have been closed. Three illegal immigrants were also arrested. This operation forms part of the City's #ReASpana Service Delivery Programme aimed at protecting consumers from unsafe products.",
    sourceHandle: "@nasiphim",
    sourceName: "Dr Nasiphi Moya on X",
    sourceUrl: "https://x.com/nasiphim/status/2067208975259464022",
    date: "2026-06-17",
    category: "Spaza Shops",
    tags: ["Mamelodi", "Pretoria", "Expired Goods", "Business Closure", "Tshwane"],
    hasVideo: true,
    hasImage: true,
  },
  {
    id: 12,
    title: "Video: Thousands of fake alcohol bottles discovered in Free State",
    summary: "A video exposé shows an illegal foreigner selling fake alcohol, following the discovery of hundreds of boxes and thousands of fake bottles of alcohol in the Free State a week prior. The post raises concerns about the lack of response from the South African health department and Home Affairs on the issue of fake products manufactured by illegal foreigners, years after South Africans died from food poisoning.",
    sourceHandle: "@PSAFLIVE",
    sourceName: "PSAFLIVE on X",
    sourceUrl: "https://x.com/PSAFLIVE/status/1643148802445004801",
    date: "2023-04-04",
    category: "Fake Alcohol",
    tags: ["Free State", "Fake Alcohol", "Video Exposé"],
    hasVideo: true,
    hasImage: false,
  },
  {
    id: 13,
    title: "'These people are killing us slowly' — fake products flooding SA communities",
    summary: "A viral social media post highlights fake products being sold by foreign nationals who 'come here and call us my friend.' The post, which garnered over 552,000 views, shows images of counterfeit goods and sparked widespread discussion about the proliferation of fake products in South African communities and the dangers they pose to public health.",
    sourceHandle: "@AdvoBarryRoux",
    sourceName: "Man's NOT Barry Roux on X",
    sourceUrl: "https://x.com/AdvoBarryRoux/status/1716078219810558276",
    date: "2023-10-22",
    category: "Consumer Awareness",
    tags: ["Counterfeit Goods", "Public Health", "Community Safety"],
    hasVideo: false,
    hasImage: true,
  },
  {
    id: 14,
    title: "Fake products consumed in Townships and Rural areas from spaza shops — no food safety enforcement",
    summary: "A social media post highlights the issue of fake products being consumed by communities in Townships and Rural areas from spaza shops. The author points to a complete lack of enforcement of Food Safety regulations in South Africa, leaving vulnerable communities exposed to counterfeit and unsafe food products.",
    sourceHandle: "@SayEntrepreneur",
    sourceName: "Proudly South African on X",
    sourceUrl: "https://x.com/SayEntrepreneur/status/1449959704147415040",
    date: "2021-10-18",
    category: "Consumer Awareness",
    tags: ["Townships", "Rural Areas", "Spaza Shops", "Food Safety", "Enforcement"],
    hasVideo: false,
    hasImage: true,
  },
  {
    id: 15,
    title: "SAPS and law enforcement partners conduct counterfeit goods operations across multiple provinces",
    summary: "The South African Police Service conducted coordinated counterfeit goods operations with various law enforcement partners. These operations target the manufacturing, distribution and sale of counterfeit goods that threaten public safety, legitimate businesses and the country's economy. Authorities continue to call on the public to report any suspected counterfeit goods operations.",
    sourceHandle: "@SAPoliceService",
    sourceName: "SA Police Service on X",
    sourceUrl: "https://x.com/SAPoliceService/status/2070393853379522780",
    date: "2026-06-24",
    category: "Law Enforcement",
    tags: ["SAPS", "Multi-Province", "Counterfeit Operations"],
    hasVideo: false,
    hasImage: true,
  },
  {
    id: 16,
    title: "Mzansi News 360View: Counterfeit goods crisis in South Africa",
    summary: "A TikTok video report by Mzansi News 360View covers the ongoing counterfeit goods crisis affecting South African communities. The report highlights how fake products are making their way into township shops and rural stores, putting consumers at risk.",
    sourceHandle: "@mzansinews360view",
    sourceName: "Mzansi News 360View on TikTok",
    sourceUrl: "https://www.tiktok.com/@mzansinews360view/video/7509458736969272581",
    date: "2025-07-03",
    category: "Consumer Awareness",
    tags: ["TikTok", "Counterfeit Crisis", "Townships", "Video Report"],
    hasVideo: true,
    hasImage: false,
  },
  {
    id: 17,
    title: "Dela Kufa Patriot raises alarm over counterfeit products sold in South African communities",
    summary: "A social media activist raises alarm over the growing issue of counterfeit products being sold in South African communities, calling for stronger enforcement action and community vigilance against fake goods.",
    sourceHandle: "@DelaKufaPatriot",
    sourceName: "Dela Kufa Patriot on X",
    sourceUrl: "https://x.com/DelaKufaPatriot/status/1963824953989398571",
    date: "2024-05-08",
    category: "Consumer Awareness",
    tags: ["Counterfeit Goods", "Community Alert", "Enforcement"],
    hasVideo: false,
    hasImage: true,
  },
];

const CATEGORIES = ["All", ...Array.from(new Set(ARTICLES.map(a => a.category)))];

export default function SAArticlesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = ARTICLES.filter(a => {
    const matchCat = activeCategory === "All" || a.category === activeCategory;
    const matchSearch = !searchTerm || a.title.toLowerCase().includes(searchTerm.toLowerCase()) || a.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative py-16 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/township-aerial.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full border border-white/20 mb-6">
            <Newspaper className="w-4 h-4 text-[#D4A853]" />
            <span className="text-white/80 text-sm">Real News from Real Sources</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            SA Counterfeit <span className="text-[#D4A853]">News</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            All articles are sourced directly from verified social media accounts, news outlets, and official government sources. Click any link to view the original post.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-white border-b border-warm-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
              <Filter className="w-4 h-4 text-warm-500 shrink-0" />
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                    activeCategory === cat
                      ? "bg-[#1B2D4F] text-white"
                      : "bg-[#F5F1EB] text-warm-500 hover:bg-warm-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full sm:w-64 px-4 py-2 rounded-lg border border-warm-200 bg-[#F5F1EB] text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30"
            />
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 bg-[#F5F1EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs text-warm-500 mb-4">Showing {filtered.length} articles</div>
          <div className="space-y-4">
            {filtered.map(article => (
              <div key={article.id} className="glass-card-hover p-6">
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 bg-[#1B2D4F] text-white text-[10px] font-semibold rounded-full uppercase tracking-wider">
                        {article.category}
                      </span>
                      <span className="flex items-center gap-1 text-warm-400 text-xs">
                        <Calendar className="w-3 h-3" />
                        {new Date(article.date).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })}
                      </span>
                      {article.hasVideo && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-50 text-red-500 text-[10px] font-semibold rounded-full">
                          <Video className="w-2.5 h-2.5" /> VIDEO
                        </span>
                      )}
                      {article.hasImage && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-blue-500 text-[10px] font-semibold rounded-full">
                          <Image className="w-2.5 h-2.5" /> IMAGE
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">{article.title}</h3>
                    <p className="text-warm-500 text-sm leading-relaxed mb-3">{article.summary}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      {article.tags.map(tag => (
                        <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 bg-white/60 rounded-full text-[10px] text-warm-500">
                          <Tag className="w-2.5 h-2.5" />{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 lg:text-right">
                    <div className="text-xs text-warm-400 mb-1">Posted by</div>
                    <div className="text-xs font-medium text-warm-600 mb-2">{article.sourceName}</div>
                    <a
                      href={article.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-[#C4943A] hover:text-[#A67A2E] font-medium transition-colors"
                    >
                      View Original Post <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <Newspaper className="w-12 h-12 text-warm-300 mx-auto mb-3" />
              <p className="text-warm-500 text-sm">No articles match your search.</p>
            </div>
          )}
        </div>
      </section>

      {/* Attribution */}
      <section className="py-6 bg-white border-t border-warm-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-warm-400 text-xs">
            All articles link directly to their original sources on X (Twitter), Facebook, and TikTok. PIASA does not own the content of these external posts. Content is reproduced here for educational and awareness purposes.
          </p>
        </div>
      </section>
    </div>
  );
}
