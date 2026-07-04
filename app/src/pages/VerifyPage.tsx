import { useState } from "react";
import { Search, Shield, Check, AlertTriangle, Loader2, Package } from "lucide-react";

interface VerifyResult {
  code: string;
  productName: string;
  brand: string;
  status: "authentic" | "counterfeit" | "unknown";
  message: string;
  verifiedDate?: string;
  retailer?: string;
}

const VERIFY_DB: Record<string, VerifyResult> = {
  "PIASA-AUTH-2847": {
    code: "PIASA-AUTH-2847",
    productName: "Nescafe Classic Coffee 200g",
    brand: "Nestle",
    status: "authentic",
    message: "This product is verified as authentic in the PIASA database. It was manufactured under licence and distributed through authorised channels.",
    verifiedDate: "2024-06-15",
    retailer: "Shoprite Checkers",
  },
  "PIASA-AUTH-9153": {
    code: "PIASA-AUTH-9153",
    productName: "Colgate Total Toothpaste 150ml",
    brand: "Colgate-Palmolive",
    status: "authentic",
    message: "Verified authentic. Product registered with PIASA and all supply chain checkpoints confirmed.",
    verifiedDate: "2024-06-10",
    retailer: "Clicks Pharmacy",
  },
  "PIASA-FAKE-0001": {
    code: "PIASA-FAKE-0001",
    productName: "Unknown Product",
    brand: "Unknown",
    status: "counterfeit",
    message: "WARNING: This verification code has been flagged as counterfeit. This product was identified as part of a counterfeit operation and should not be purchased or consumed.",
  },
};

export default function VerifyPage() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<VerifyResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = () => {
    if (!code.trim()) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const found = VERIFY_DB[code.trim().toUpperCase()];
      if (found) {
        setResult(found);
      } else {
        setResult({
          code: code.trim().toUpperCase(),
          productName: "Not Found",
          brand: "Unknown",
          status: "unknown",
          message: "This verification code is not in our database. This may mean the product has not been registered with PIASA yet. Please check the code and try again, or use our barcode scanner for alternative verification.",
        });
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div>
      <section className="relative py-20 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/warn-shopping.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full border border-white/20 mb-6">
            <Shield className="w-4 h-4 text-[#D4A853]" />
            <span className="text-white/80 text-sm">Product Verification</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Verify a <span className="text-[#D4A853]">Product</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            Enter a PIASA verification code to check if a product is authentic, or use our barcode scanner for instant results.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F1EB]">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-6 mb-6">
            <label className="block text-sm font-medium text-slate-800 mb-2">Enter Verification Code</label>
            <div className="flex gap-3">
              <input
                type="text"
                value={code}
                onChange={e => setCode(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleVerify()}
                placeholder="e.g. PIASA-AUTH-2847"
                className="flex-1 px-4 py-3 rounded-lg border border-warm-200 bg-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30 uppercase"
              />
              <button onClick={handleVerify} disabled={loading} className="btn-navy px-6 py-3 text-sm">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-warm-400 text-xs mt-2">
              Try demo codes: PIASA-AUTH-2847 (authentic), PIASA-FAKE-0001 (counterfeit)
            </p>
          </div>

          {result && (
            <div className={`glass-card p-6 border-l-4 ${
              result.status === "authentic" ? "border-l-emerald-500" :
              result.status === "counterfeit" ? "border-l-red-500" : "border-l-amber-500"
            }`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  result.status === "authentic" ? "bg-emerald-50" :
                  result.status === "counterfeit" ? "bg-red-50" : "bg-amber-50"
                }`}>
                  {result.status === "authentic" ? <Check className="w-6 h-6 text-emerald-500" /> :
                   result.status === "counterfeit" ? <AlertTriangle className="w-6 h-6 text-red-500" /> :
                   <Package className="w-6 h-6 text-amber-500" />}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{result.productName}</h3>
                  <p className="text-warm-500 text-xs">{result.brand}</p>
                </div>
              </div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${
                result.status === "authentic" ? "bg-emerald-50 text-emerald-600" :
                result.status === "counterfeit" ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"
              }`}>
                {result.status === "authentic" ? "VERIFIED AUTHENTIC" : result.status === "counterfeit" ? "COUNTERFEIT WARNING" : "NOT FOUND"}
              </span>
              <p className="text-warm-500 text-sm mb-3">{result.message}</p>
              {result.verifiedDate && (
                <div className="text-xs text-warm-400">Verified on: {result.verifiedDate} {result.retailer && `via ${result.retailer}`}</div>
              )}
            </div>
          )}

          <div className="text-center mt-6">
            <p className="text-warm-500 text-sm mb-3">Don't have a verification code?</p>
            <a href="#/scan" className="btn-gold text-sm px-6 py-2.5 inline-flex items-center gap-2">
              <Package className="w-4 h-4" /> Use Barcode Scanner
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
