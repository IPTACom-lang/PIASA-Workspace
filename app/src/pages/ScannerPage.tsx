import { useState, useEffect, useRef } from "react";
import { Camera, Search, Package, Shield, AlertTriangle, Check, X, Loader2 } from "lucide-react";

interface ProductResult {
  barcode: string;
  name: string;
  brand: string;
  category: string;
  status: "authentic" | "counterfeit" | "unknown";
  manufactureDate: string;
  batchNumber: string;
  supplyChain: { step: string; location: string; date: string }[];
  verificationNotes: string;
}

const MOCK_DB: Record<string, ProductResult> = {
  "6001007001012": {
    barcode: "6001007001012",
    name: "Nescafe Classic Coffee 200g",
    brand: "Nestle",
    category: "Food & Beverage",
    status: "authentic",
    manufactureDate: "2024-01-15",
    batchNumber: "ZA-NEST-2024-0115-A7",
    supplyChain: [
      { step: "Manufactured", location: "East London Factory, EC", date: "2024-01-15" },
      { step: "Quality Control", location: "East London, EC", date: "2024-01-16" },
      { step: "Distribution Centre", location: "Johannesburg, GP", date: "2024-01-20" },
      { step: "Retailer", location: "Checkers Sandton, GP", date: "2024-01-22" },
    ],
    verificationNotes: "Product verified as authentic. All supply chain checkpoints confirmed.",
  },
  "6009600001234": {
    barcode: "6009600001234",
    name: "Colgate Total Toothpaste 150ml",
    brand: "Colgate-Palmolive",
    category: "Personal Care",
    status: "authentic",
    manufactureDate: "2023-11-10",
    batchNumber: "ZA-COL-2023-1110-B2",
    supplyChain: [
      { step: "Manufactured", location: "Boksburg Factory, GP", date: "2023-11-10" },
      { step: "Quality Control", location: "Boksburg, GP", date: "2023-11-11" },
      { step: "Distribution Centre", location: "Cape Town, WC", date: "2023-11-15" },
      { step: "Retailer", location: "Clicks Sea Point, WC", date: "2023-11-18" },
    ],
    verificationNotes: "Verified authentic. Product has full traceability record.",
  },
  "1234567890123": {
    barcode: "1234567890123",
    name: "Premium Brand Sunglasses",
    brand: "Unknown",
    category: "Fashion Accessories",
    status: "counterfeit",
    manufactureDate: "Unknown",
    batchNumber: "N/A",
    supplyChain: [
      { step: "Flagged Origin", location: "Unknown Import", date: "Unknown" },
      { step: "Intercept Point", location: "Johannesburg CBD, GP", date: "2024-03-15" },
    ],
    verificationNotes: "WARNING: This barcode has been flagged as counterfeit. Do not purchase. Report to PIASA immediately.",
  },
  "6001240004567": {
    barcode: "6001240004567",
    name: "Simba Chips Tomato 125g",
    brand: "PepsiCo SA",
    category: "Food & Beverage",
    status: "authentic",
    manufactureDate: "2024-02-20",
    batchNumber: "ZA-SIM-2024-0220-C1",
    supplyChain: [
      { step: "Manufactured", location: "Isando Factory, GP", date: "2024-02-20" },
      { step: "Quality Control", location: "Isando, GP", date: "2024-02-21" },
      { step: "Distribution", location: "Pretoria, GP", date: "2024-02-23" },
      { step: "Retailer", location: "Spar Menlyn, GP", date: "2024-02-25" },
    ],
    verificationNotes: "Authentic product. Verified through PIASA supply chain database.",
  },
  "6009801007890": {
    barcode: "6009801007890",
    name: "Johnson's Baby Powder 200g",
    brand: "Johnson & Johnson",
    category: "Baby Care",
    status: "unknown",
    manufactureDate: "Unknown",
    batchNumber: "Unknown",
    supplyChain: [],
    verificationNotes: "Barcode not found in PIASA verified database. This does not necessarily mean the product is counterfeit. Please check packaging carefully and report any suspicious signs.",
  },
};

export default function ScannerPage() {
  const [scannerActive, setScannerActive] = useState(false);
  const [manualBarcode, setManualBarcode] = useState("");
  const [result, setResult] = useState<ProductResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    setCameraError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setScannerActive(true);
    } catch {
      setCameraError("Unable to access camera. Please ensure you have granted camera permissions, or use manual entry below.");
      setScannerActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setScannerActive(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const lookupProduct = (barcode: string) => {
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const found = MOCK_DB[barcode];
      if (found) {
        setResult(found);
      } else {
        setResult({
          barcode,
          name: "Unknown Product",
          brand: "Unknown",
          category: "Unknown",
          status: "unknown",
          manufactureDate: "Unknown",
          batchNumber: "Unknown",
          supplyChain: [],
          verificationNotes: "This barcode is not in the PIASA database. This does not confirm the product is counterfeit — it may simply not be registered yet. Please inspect packaging carefully and use our Report tool if you have concerns.",
        });
      }
      setLoading(false);
      stopCamera();
    }, 1500);
  };

  const handleManualLookup = () => {
    if (manualBarcode.trim().length >= 8) {
      lookupProduct(manualBarcode.trim());
    }
  };

  // Simulate scan
  const simulateScan = () => {
    const codes = Object.keys(MOCK_DB);
    const random = codes[Math.floor(Math.random() * codes.length)];
    lookupProduct(random);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative py-16 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/warn-tampered.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full border border-white/20 mb-6">
            <Shield className="w-4 h-4 text-[#D4A853]" />
            <span className="text-white/80 text-sm">Product Authentication</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Barcode <span className="text-[#D4A853]">Scanner</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            Scan or enter a product barcode to verify its authenticity, view supply chain history, and check if it has been flagged as counterfeit.
          </p>
        </div>
      </section>

      {/* Scanner */}
      <section className="py-12 bg-[#F5F1EB]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Camera */}
          <div className="glass-card p-4 mb-6">
            <div className="relative aspect-[4/3] bg-slate-900 rounded-xl overflow-hidden">
              {scannerActive ? (
                <>
                  <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-48 h-16 border-2 border-[#D4A853]/50 rounded-lg" />
                  </div>
                  <button onClick={stopCamera} className="absolute top-3 right-3 p-2 bg-red-500 text-white rounded-lg text-xs">
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-white">
                  <Camera className="w-12 h-12 text-white/30 mb-3" />
                  <p className="text-white/50 text-sm mb-4">Camera scanner</p>
                  <button onClick={startCamera} className="btn-gold text-sm px-6 py-2.5">
                    <Camera className="w-4 h-4 inline mr-2" />Open Camera
                  </button>
                </div>
              )}
            </div>
            {cameraError && (
              <div className="mt-3 p-3 bg-red-50 text-red-600 text-xs rounded-lg flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />{cameraError}
              </div>
            )}
          </div>

          {/* Manual Entry */}
          <div className="glass-card p-6 mb-6">
            <h3 className="font-semibold text-slate-900 text-sm mb-3 flex items-center gap-2">
              <Search className="w-4 h-4 text-[#C4943A]" /> Manual Barcode Entry
            </h3>
            <div className="flex gap-3">
              <input
                type="text"
                value={manualBarcode}
                onChange={e => setManualBarcode(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleManualLookup()}
                placeholder="Enter barcode number (e.g. 6001007001012)"
                className="flex-1 px-4 py-2.5 rounded-lg border border-warm-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C4943A]/30"
              />
              <button onClick={handleManualLookup} className="btn-navy px-5 py-2.5 text-sm">
                <Search className="w-4 h-4" />
              </button>
            </div>
            <p className="text-warm-400 text-xs mt-2">Try these demo codes: 6001007001012 (authentic), 1234567890123 (counterfeit), 6009801007890 (unknown)</p>
          </div>

          {/* Demo Button */}
          <div className="text-center mb-8">
            <button onClick={simulateScan} className="text-xs text-[#C4943A] hover:text-[#A67A2E] underline transition-colors">
              Simulate a random scan
            </button>
          </div>

          {/* Loading */}
          {loading && (
            <div className="glass-card p-8 text-center">
              <Loader2 className="w-8 h-8 text-[#C4943A] animate-spin mx-auto mb-3" />
              <p className="text-warm-500 text-sm">Looking up product...</p>
            </div>
          )}

          {/* Result */}
          {result && !loading && (
            <div className={`glass-card p-6 border-l-4 ${
              result.status === "authentic" ? "border-l-emerald-500" :
              result.status === "counterfeit" ? "border-l-red-500" : "border-l-amber-500"
            }`}>
              {/* Status Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    result.status === "authentic" ? "bg-emerald-50" :
                    result.status === "counterfeit" ? "bg-red-50" : "bg-amber-50"
                  }`}>
                    {result.status === "authentic" ? <Check className="w-6 h-6 text-emerald-500" /> :
                     result.status === "counterfeit" ? <AlertTriangle className="w-6 h-6 text-red-500" /> :
                     <Package className="w-6 h-6 text-amber-500" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">{result.name}</h3>
                    <p className="text-warm-500 text-xs">{result.brand} &middot; {result.category}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  result.status === "authentic" ? "bg-emerald-50 text-emerald-600" :
                  result.status === "counterfeit" ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"
                }`}>
                  {result.status === "authentic" ? "AUTHENTIC" : result.status === "counterfeit" ? "COUNTERFEIT" : "UNKNOWN"}
                </span>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white/60 rounded-lg p-3">
                  <div className="text-[10px] text-warm-400 uppercase tracking-wider">Barcode</div>
                  <div className="text-sm font-medium text-slate-800">{result.barcode}</div>
                </div>
                <div className="bg-white/60 rounded-lg p-3">
                  <div className="text-[10px] text-warm-400 uppercase tracking-wider">Manufacture Date</div>
                  <div className="text-sm font-medium text-slate-800">{result.manufactureDate}</div>
                </div>
                <div className="bg-white/60 rounded-lg p-3">
                  <div className="text-[10px] text-warm-400 uppercase tracking-wider">Batch Number</div>
                  <div className="text-sm font-medium text-slate-800">{result.batchNumber}</div>
                </div>
                <div className="bg-white/60 rounded-lg p-3">
                  <div className="text-[10px] text-warm-400 uppercase tracking-wider">Verification</div>
                  <div className="text-sm font-medium text-slate-800 capitalize">{result.status}</div>
                </div>
              </div>

              {/* Supply Chain */}
              {result.supplyChain.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">Supply Chain History</h4>
                  <div className="space-y-2">
                    {result.supplyChain.map((step, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm">
                        <div className="w-6 h-6 rounded-full bg-[#1B2D4F] text-white text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</div>
                        <div className="flex-1">
                          <span className="font-medium text-slate-800">{step.step}</span>
                          <span className="text-warm-400 text-xs"> &middot; {step.location}</span>
                        </div>
                        <span className="text-warm-400 text-xs">{step.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes */}
              <div className={`p-3 rounded-lg text-xs ${
                result.status === "authentic" ? "bg-emerald-50 text-emerald-700" :
                result.status === "counterfeit" ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-700"
              }`}>
                <strong>Note:</strong> {result.verificationNotes}
              </div>

              {result.status === "counterfeit" && (
                <div className="mt-4 text-center">
                  <a href="#/report" className="btn-gold text-sm px-6 py-2.5 inline-flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> Report This Product
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
