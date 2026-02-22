import { useState } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import RoadmapSection from "@/components/RoadmapSection";
import { Shield, Zap, BarChart3, ChevronDown, Github, Building2, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const stats = [
  { label: "Products Analyzed", value: "50,000+", icon: "📦" },
  { label: "FSSAI Checks", value: "9 Point", icon: "✅" },
  { label: "Risk Profiles", value: "5 Groups", icon: "👥" },
  { label: "Accuracy", value: "97.4%", icon: "🎯" },
];

const Index = () => {
  const [filter, setFilter] = useState<"all" | "safe" | "caution" | "danger">("all");

  const filtered = filter === "all" ? products : products.filter((p) => p.safetyLevel === filter);

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-border/50 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center text-base">
              🔬
            </div>
            <div>
              <h1 className="font-orbitron text-sm font-bold text-foreground tracking-wider">NutriScan</h1>
              <p className="text-xs text-muted-foreground -mt-0.5">Safety Metre</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-xs text-muted-foreground">
            <a href="#products" className="hover:text-primary transition-colors">Products</a>
            <a href="#roadmap" className="hover:text-primary transition-colors">Roadmap</a>
            <span className="glass-card px-3 py-1.5 rounded-full text-neon-green text-xs font-mono border border-primary/30">
              ● AI LIVE
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs glass-card px-2.5 py-1 rounded-full font-mono text-muted-foreground hidden sm:block">
              FSSAI · BIS · ISI
            </span>
            <div className="w-2 h-2 rounded-full bg-neon-green pulse-green" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      {/* BIS Certification Badge */}
      <section className="py-4 px-4 border-b border-border/50">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-6 flex-wrap">
          <div className="flex items-center gap-3 glass-card px-5 py-3 rounded-xl border border-primary/30">
            <div className="w-12 h-12 rounded-full bg-primary/10 border-2 border-primary/40 flex items-center justify-center">
              <span className="text-xl font-black text-primary" style={{ textShadow: "0 0 10px hsl(142 76% 48% / 0.5)" }}>BIS</span>
            </div>
            <div>
              <p className="text-xs font-bold text-foreground font-orbitron tracking-wide">Bureau of Indian Standards</p>
              <p className="text-xs text-muted-foreground">ISI Mark · Quality Certified · BIS Act 2016</p>
            </div>
          </div>
          <div className="flex items-center gap-3 glass-card px-5 py-3 rounded-xl border border-neon-cyan/30">
            <div className="w-12 h-12 rounded-full bg-neon-cyan/10 border-2 border-neon-cyan/40 flex items-center justify-center">
              <span className="text-lg font-bold" style={{ color: "var(--neon-cyan)" }}>🏛️</span>
            </div>
            <div>
              <p className="text-xs font-bold text-foreground font-orbitron tracking-wide">FSSAI Certified</p>
              <p className="text-xs text-muted-foreground">Food Safety & Standards Authority of India</p>
            </div>
          </div>
          <div className="flex items-center gap-3 glass-card px-5 py-3 rounded-xl border border-neon-yellow/30">
            <div className="w-12 h-12 rounded-full bg-neon-yellow/10 border-2 border-neon-yellow/40 flex items-center justify-center">
              <span className="text-lg font-bold" style={{ color: "var(--neon-yellow)" }}>⚗️</span>
            </div>
            <div>
              <p className="text-xs font-bold text-foreground font-orbitron tracking-wide">ISI Validated</p>
              <p className="text-xs text-muted-foreground">Indian Standards Institute Mark</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: `url(${heroBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 40%, hsl(0 0% 4%) 100%)" }} />
        
        {/* Scan line effect */}
        <div
          className="absolute left-0 right-0 h-px opacity-30 scan-line"
          style={{ background: "linear-gradient(to right, transparent, hsl(142 76% 48%), transparent)" }}
        />

        <div className="relative max-w-6xl mx-auto px-4 pt-20 pb-16 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6 border border-primary/30">
            <Zap size={12} className="text-primary" />
            <span className="text-xs font-mono text-muted-foreground tracking-widest">
              AI-POWERED · GOVERNMENT-ALIGNED · FSSAI CERTIFIED
            </span>
          </div>

          <h1 className="font-orbitron text-3xl md:text-5xl lg:text-6xl font-black text-foreground mb-4 leading-tight">
            Know What's{" "}
            <span className="text-neon-green" style={{ textShadow: "0 0 30px hsl(142 76% 48% / 0.6)" }}>
              Inside
            </span>{" "}
            Your Food
          </h1>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            NutriScan decodes every ingredient, validates FSSAI & BIS compliance, detects misleading claims, 
            and calculates a real-time <strong className="text-foreground">Safety Score</strong> using AI — 
            in seconds.
          </p>

          {/* Search */}
          <div className="mb-10">
            <SearchBar />
            <p className="text-xs text-muted-foreground mt-3">
              Try: <button className="text-primary hover:underline mx-1" onClick={() => {}}>Maggi</button>
              <button className="text-primary hover:underline mx-1">Lay's</button>
              <button className="text-primary hover:underline mx-1">Coca-Cola</button>
              <button className="text-primary hover:underline mx-1">Kurkure</button>
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat, i) => (
              <div key={stat.label} className="glass-card p-4 rounded-xl animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="font-orbitron font-bold text-primary text-lg">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <a href="#products" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors animate-float">
              <span className="text-xs">Explore Products</span>
              <ChevronDown size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Compliance Banner */}
      <div className="border-y border-border/50 py-3 overflow-hidden">
        <div className="flex gap-8 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          {Array(3).fill([
            "🏛️ FSSAI Licensed", "✅ BIS Compliant", "⚗️ ISI Validated",
            "🔬 Lab Verified", "⚠️ Recall Alerts", "🤖 AI Decoded",
            "🇮🇳 Made for India", "🔒 Safety First",
          ]).flat().map((item, i) => (
            <span key={i} className="text-xs text-muted-foreground font-mono px-4">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Products Section */}
      <section id="products" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 glass-card px-3 py-1.5 rounded-full mb-2">
                <BarChart3 size={12} className="text-primary" />
                <span className="text-xs font-mono text-muted-foreground tracking-widest">DEMO CATALOG</span>
              </div>
              <h2 className="font-orbitron text-xl md:text-2xl font-bold text-foreground">
                Popular Indian Snacks — <span className="text-neon-green">Analyzed</span>
              </h2>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2">
              {(["all", "safe", "caution", "danger"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all capitalize tracking-wide ${
                    filter === f
                      ? f === "all" ? "bg-primary/20 border border-primary/50 text-primary" :
                        f === "safe" ? "badge-safe" :
                        f === "caution" ? "badge-caution" : "badge-danger"
                      : "glass-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f === "all" ? "All" : f === "safe" ? "✅ Safe" : f === "caution" ? "⚠️ Caution" : "❌ Risk"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 border-t border-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-foreground mb-3">
              AI-Powered <span className="text-neon-green">Intelligence</span>
            </h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              Nine-point compliance validation system backed by government databases
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                icon: "🔬", title: "Ingredient Decoder",
                desc: "AI maps every additive, preservative, and E-number to health impact data, flagging INS codes and hidden risks.",
                color: "var(--neon-green)",
              },
              {
                icon: "🏛️", title: "FSSAI + BIS Validation",
                desc: "Cross-references license numbers with official databases. Detects expired permits, forged certifications, and recall lists.",
                color: "var(--neon-cyan)",
              },
              {
                icon: "👤", title: "Personalized Risk AI",
                desc: "Generates custom risk scores for 5 health profiles: Children, Diabetics, Pregnant, Hypertensive, and Fitness users.",
                color: "var(--neon-yellow)",
              },
              {
                icon: "📊", title: "Safety Metre Gauge",
                desc: "Dynamic semi-circular gauge with animated percentage score, color-coded Green/Yellow/Red safety zones.",
                color: "var(--neon-green)",
              },
              {
                icon: "⚠️", title: "Misleading Claims Detection",
                desc: "Identifies deceptive marketing terms like 'natural', 'healthy', 'sugar-free' when contradicted by ingredient data.",
                color: "var(--neon-red)",
              },
              {
                icon: "🔄", title: "Real-Time Recall Alerts",
                desc: "Live integration with FSSAI recall notices and consumer alerts. Instant notification for unsafe batch numbers.",
                color: "var(--neon-yellow)",
              },
            ].map((feature, i) => (
              <div
                key={feature.title}
                className="glass-card p-6 rounded-xl animate-fade-in-up group hover:border-primary/30 transition-all"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="font-orbitron font-bold text-sm text-foreground mb-2">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <div id="roadmap">
        <RoadmapSection />
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">🔬</span>
                <h3 className="font-orbitron font-bold text-foreground">NutriScan</h3>
              </div>
              <p className="text-xs text-muted-foreground max-w-xs">
                India's AI-powered food safety intelligence platform. Trusted. Transparent. Futuristic.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 glass-card px-3 py-2 rounded-lg text-xs text-muted-foreground">
                <Building2 size={12} className="text-primary" />
                FSSAI Aligned
              </div>
              <div className="flex items-center gap-2 glass-card px-3 py-2 rounded-lg text-xs text-muted-foreground">
                <Shield size={12} className="text-primary" />
                BIS Compliant
              </div>
              <div className="flex items-center gap-2 glass-card px-3 py-2 rounded-lg text-xs text-muted-foreground">
                <Star size={12} className="text-accent" />
                Startup India
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border/50">
            <p className="text-xs text-muted-foreground">
              © 2025 NutriScan Safety Metre. AI-decoded food intelligence for every Indian.
            </p>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span>Powered by AI</span>
              <span>·</span>
              <span>FSSAI Act 2006</span>
              <span>·</span>
              <span>BIS Act 2016</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
