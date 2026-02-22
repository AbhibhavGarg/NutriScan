import { useParams, useNavigate } from "react-router-dom";
import { products, getSafetyColor, getSafetyLabel } from "@/data/products";
import SafetyMeter from "@/components/SafetyMeter";
import NutritionChart from "@/components/NutritionChart";
import RiskProfileChart from "@/components/RiskProfileChart";
import {
  ArrowLeft, Shield, AlertTriangle, XCircle, CheckCircle2, 
  XOctagon, FileText, AlertOctagon, Star, Cpu, Building2, MessageSquare
} from "lucide-react";

const CheckItem = ({ label, passed, icon: Icon }: { label: string; passed: boolean; icon?: any }) => (
  <div className={`flex items-center gap-2.5 p-3 rounded-xl glass-card ${passed ? "border-primary/20" : "border-neon-red/20"}`}>
    {passed ? (
      <CheckCircle2 size={16} className="text-neon-green flex-shrink-0" />
    ) : (
      <XOctagon size={16} className="text-neon-red flex-shrink-0" />
    )}
    <span className="text-xs text-muted-foreground">{label}</span>
    <span className={`ml-auto text-xs font-bold ${passed ? "text-neon-green" : "text-neon-red"}`}>
      {passed ? "PASS" : "FAIL"}
    </span>
  </div>
);

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  if (!product) {
    navigate("/");
    return null;
  }

  const colors = getSafetyColor(product.safetyLevel);
  const SafetyIcon = product.safetyLevel === "safe" ? Shield : product.safetyLevel === "caution" ? AlertTriangle : XCircle;

  const checks = [
    { label: "FSSAI License Valid", passed: product.fssaiValid },
    { label: "BIS Mark Present", passed: product.bisMarked },
    { label: "ISI Validated", passed: product.isiValidated },
    { label: "No Active Recall Alert", passed: !product.recallAlert },
    { label: "Lab Report Available", passed: product.labReportAvailable },
    { label: "Ingredient Transparency", passed: product.ingredients.every((i) => i.level !== "danger") },
    { label: "Sodium Within FSSAI Limits", passed: product.nutrition.sodium < 10 },
    { label: "Sugar Within FSSAI Limits", passed: product.nutrition.sugar < 15 },
    { label: "No Banned Additives", passed: !product.ingredients.some((i) => i.name.includes("INS 319") || i.name.includes("Tartrazine")) },
  ];

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-border/50 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="text-sm">Back</span>
          </button>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2">
            <span className="text-base">{product.emoji}</span>
            <span className="font-orbitron text-xs font-bold text-foreground truncate">{product.name}</span>
          </div>
          <div className={`ml-auto px-3 py-1 rounded-full text-xs font-bold ${colors.bg}`}>
            {getSafetyLabel(product.safetyLevel)}
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Recall Alert Banner */}
        {product.recallAlert && (
          <div className="mb-6 flex items-center gap-3 p-4 rounded-xl badge-danger border border-neon-red/40 animate-pulse">
            <AlertOctagon size={20} className="text-neon-red flex-shrink-0" />
            <div>
              <p className="text-sm font-bold text-neon-red">⚠ ACTIVE RECALL ALERT</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                This product has an active FSSAI recall notice. Check official FSSAI portal for affected batch numbers.
              </p>
            </div>
          </div>
        )}

        {/* Product Header Card */}
        <div className="glass-card p-6 md:p-8 rounded-2xl mb-6">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Product visual */}
            <div className="flex-shrink-0 flex flex-col items-center">
              <div
                className="w-32 h-32 md:w-40 md:h-40 rounded-2xl flex items-center justify-center text-6xl md:text-7xl"
                style={{
                  background: `${colors.hex}12`,
                  border: `2px solid ${colors.hex}30`,
                  boxShadow: `0 0 30px ${colors.hex}20`,
                }}
              >
                {product.emoji}
              </div>
              <div className="mt-4">
                <SafetyMeter score={product.safetyScore} level={product.safetyLevel} size={180} />
              </div>
            </div>

            {/* Product info */}
            <div className="flex-1">
              <div className="flex flex-wrap items-start gap-3 mb-2">
                <div>
                  <h1 className="font-orbitron text-xl md:text-2xl font-black text-foreground">{product.name}</h1>
                  <p className="text-muted-foreground text-sm mt-1">{product.brand} · {product.category}</p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{product.description}</p>

              {/* Key info grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
                <div className="glass-card p-3 rounded-xl">
                  <p className="text-xs text-muted-foreground mb-1">Serving Size</p>
                  <p className="text-sm font-semibold font-mono text-foreground">{product.servingSize}</p>
                </div>
                <div className="glass-card p-3 rounded-xl">
                  <p className="text-xs text-muted-foreground mb-1">Calories</p>
                  <p className="text-sm font-semibold font-mono text-neon-yellow">{product.calories} kcal</p>
                </div>
                <div className="glass-card p-3 rounded-xl">
                  <p className="text-xs text-muted-foreground mb-1">Compliance</p>
                  <p className="text-sm font-semibold font-mono" style={{ color: colors.hex }}>
                    {product.complianceCount}/{product.totalChecks} Checks
                  </p>
                </div>
              </div>

              {/* FSSAI License */}
              <div className="flex items-center gap-2 glass-card px-4 py-2.5 rounded-xl w-fit">
                <Building2 size={14} className="text-primary" />
                <span className="text-xs text-muted-foreground">FSSAI License:</span>
                <span className="font-mono text-xs text-foreground">{product.fssaiLicense}</span>
                {product.fssaiValid ? (
                  <span className="badge-safe px-2 py-0.5 rounded-full text-xs font-bold">✓ VALID</span>
                ) : (
                  <span className="badge-danger px-2 py-0.5 rounded-full text-xs font-bold">✗ INVALID</span>
                )}
              </div>

              {/* Concern tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {product.concerns.map((concern) => (
                  <span key={concern} className="badge-danger px-3 py-1 rounded-full text-xs font-mono">
                    ⚠ {concern}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Compliance Checks */}
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center gap-2 mb-5">
              <Shield size={16} className="text-primary" />
              <h2 className="font-orbitron font-bold text-sm text-foreground">9-Point Compliance Check</h2>
              <div className="ml-auto glass-card px-3 py-1 rounded-full text-xs font-mono" style={{ color: colors.hex }}>
                {product.complianceCount}/{product.totalChecks} PASS
              </div>
            </div>
            <div className="space-y-2">
              {checks.map((check) => (
                <CheckItem key={check.label} label={check.label} passed={check.passed} />
              ))}
            </div>
          </div>

          {/* Ingredients */}
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center gap-2 mb-5">
              <Cpu size={16} className="text-primary" />
              <h2 className="font-orbitron font-bold text-sm text-foreground">AI Ingredient Analysis</h2>
            </div>
            <div className="space-y-3">
              {product.ingredients.map((ingredient) => {
                const iColors = getSafetyColor(ingredient.level);
                return (
                  <div
                    key={ingredient.name}
                    className="glass-card p-3 rounded-xl"
                    style={{ borderColor: `${iColors.hex}30` }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: iColors.hex, boxShadow: `0 0 6px ${iColors.hex}` }} />
                      <span className="text-sm font-semibold text-foreground">{ingredient.name}</span>
                      <span className={`ml-auto text-xs px-2 py-0.5 rounded-full font-bold ${iColors.bg}`}>
                        {ingredient.level === "safe" ? "SAFE" : ingredient.level === "caution" ? "CAUTION" : "RISK"}
                      </span>
                    </div>
                    {ingredient.concern && (
                      <p className="text-xs text-muted-foreground ml-4">{ingredient.concern}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Nutrition Chart */}
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-base">🥗</span>
              <h2 className="font-orbitron font-bold text-sm text-foreground">Nutrition Composition</h2>
            </div>
            <NutritionChart nutrition={product.nutrition} />
          </div>

          {/* Risk Profile Chart */}
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-base">👥</span>
              <h2 className="font-orbitron font-bold text-sm text-foreground">Personalized Risk Profile</h2>
            </div>
            <RiskProfileChart profiles={product.riskProfiles} />
          </div>
        </div>

        {/* Misleading Claims */}
        {product.misleadingClaims.length > 0 && (
          <div className="glass-card p-6 rounded-2xl mb-6 border border-neon-yellow/20">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle size={16} className="text-neon-yellow" />
              <h2 className="font-orbitron font-bold text-sm text-foreground">Misleading Claims Detected</h2>
              <span className="ml-auto badge-caution px-2.5 py-1 rounded-full text-xs font-bold">
                {product.misleadingClaims.length} FOUND
              </span>
            </div>
            <div className="space-y-3">
              {product.misleadingClaims.map((claim, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl glass-card border border-neon-yellow/20">
                  <span className="text-neon-yellow text-sm flex-shrink-0">⚠</span>
                  <p className="text-sm text-muted-foreground">{claim}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Healthier Alternatives */}
        <div className="glass-card p-6 rounded-2xl mb-6 border border-primary/20">
          <div className="flex items-center gap-2 mb-4">
            <Star size={16} className="text-neon-green" />
            <h2 className="font-orbitron font-bold text-sm text-foreground">Healthier Alternatives</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            {product.alternatives.map((alt) => (
              <div
                key={alt}
                className="glass-card p-4 rounded-xl text-center cursor-pointer hover:border-primary/40 transition-all"
              >
                <div className="text-2xl mb-2">✅</div>
                <p className="text-xs font-semibold text-foreground">{alt}</p>
                <p className="text-xs text-neon-green mt-1 font-mono">HEALTHIER CHOICE</p>
              </div>
            ))}
          </div>
        </div>

        {/* Lab Report Status */}
        <div className={`glass-card p-5 rounded-2xl mb-6 flex items-center gap-4 ${
          product.labReportAvailable ? "border border-primary/20" : "border border-neon-red/20"
        }`}>
          <FileText size={24} className={product.labReportAvailable ? "text-neon-green" : "text-neon-red"} />
          <div>
            <p className="font-semibold text-foreground text-sm">Lab Report Status</p>
            <p className="text-xs text-muted-foreground">
              {product.labReportAvailable
                ? "✅ Third-party lab test report available. Product passed safety analysis."
                : "❌ Lab report not publicly available. Request transparency from manufacturer."}
            </p>
          </div>
          <div className={`ml-auto px-3 py-1.5 rounded-full text-xs font-bold ${
            product.labReportAvailable ? "badge-safe" : "badge-danger"
          }`}>
            {product.labReportAvailable ? "AVAILABLE" : "MISSING"}
          </div>
        </div>

        {/* Customer Reviews */}
        {product.reviews && product.reviews.length > 0 && (
          <div className="glass-card p-6 rounded-2xl mb-6 border border-border/50">
            <div className="flex items-center gap-2 mb-5">
              <MessageSquare size={16} className="text-primary" />
              <h2 className="font-orbitron font-bold text-sm text-foreground">Customer Reviews</h2>
              <span className="ml-auto glass-card px-3 py-1 rounded-full text-xs font-mono text-muted-foreground">
                {product.reviews.length} REVIEWS
              </span>
            </div>
            <div className="space-y-4">
              {product.reviews.map((review, i) => (
                <div key={i} className="glass-card p-4 rounded-xl border border-border/30">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-lg">
                      {review.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">{review.user}</p>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }, (_, idx) => (
                        <Star
                          key={idx}
                          size={12}
                          className={idx < review.rating ? "text-neon-yellow fill-neon-yellow" : "text-muted-foreground/30"}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="glass-card p-4 rounded-xl text-center">
          <p className="text-xs text-muted-foreground">
            ⚠️ NutriScan data is AI-generated and cross-referenced with public FSSAI/BIS databases. 
            Always verify with official government portals. For medical advice, consult a registered dietitian.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
