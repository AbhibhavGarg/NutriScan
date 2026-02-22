const phases = [
  {
    phase: "Phase 1",
    title: "Foundation & Core",
    status: "live",
    icon: "🚀",
    period: "Q1 2025",
    items: [
      "AI ingredient decoder engine",
      "FSSAI database integration",
      "Safety meter algorithm v1.0",
      "5 product demo catalog",
      "Mobile-responsive PWA",
    ],
  },
  {
    phase: "Phase 2",
    title: "Scale & Intelligence",
    status: "active",
    icon: "🧠",
    period: "Q3 2025",
    items: [
      "Barcode scanner (camera-based)",
      "10,000+ product database",
      "Personalized risk profile AI",
      "Real-time recall alerts API",
      "Lab report aggregation",
    ],
  },
  {
    phase: "Phase 3",
    title: "Government Integration",
    status: "upcoming",
    icon: "🏛️",
    period: "Q1 2026",
    items: [
      "Direct BIS/FSSAI API sync",
      "Ministry of Health data pipeline",
      "Real-time compliance dashboard",
      "Retailer certification portal",
      "Consumer complaint integration",
    ],
  },
  {
    phase: "Phase 4",
    title: "National Platform",
    status: "vision",
    icon: "🌐",
    period: "Q3 2026",
    items: [
      "Pan-India retail chain integration",
      "AI nutritionist chatbot",
      "Vernacular language support (22 langs)",
      "School & hospital nutrition programs",
      "Export compliance for Indian brands",
    ],
  },
];

const statusConfig = {
  live: { label: "LIVE", className: "badge-safe" },
  active: { label: "IN PROGRESS", className: "badge-caution" },
  upcoming: { label: "UPCOMING", className: "glass-card border-neon-green text-muted-foreground" },
  vision: { label: "VISION", className: "glass-card border-neon-yellow text-muted-foreground" },
};

const RoadmapSection = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-4">
            <span className="text-xs text-neon-green font-mono tracking-widest">PRODUCT ROADMAP</span>
          </div>
          <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-foreground">
            From Demo to <span className="text-neon-green">National Standard</span>
          </h2>
          <p className="text-muted-foreground mt-3 text-sm max-w-xl mx-auto">
            NutriScan is built to become India's trusted food safety intelligence platform, 
            government-aligned and AI-powered.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-neon/0 via-primary/40 to-neon/0 hidden md:block" 
               style={{ background: "linear-gradient(to bottom, transparent, hsl(142 76% 48% / 0.5), transparent)" }} />

          <div className="space-y-6">
            {phases.map((phase, idx) => {
              const config = statusConfig[phase.status as keyof typeof statusConfig];
              return (
                <div
                  key={phase.phase}
                  className="glass-card p-6 md:ml-16 relative animate-fade-in-up"
                  style={{ animationDelay: `${idx * 150}ms` }}
                >
                  {/* Phase dot on timeline */}
                  <div className={`absolute -left-[2.65rem] top-6 w-5 h-5 rounded-full hidden md:flex items-center justify-center
                    ${phase.status === "live" ? "bg-neon-green shadow-neon-green" :
                      phase.status === "active" ? "bg-neon-yellow shadow-neon-yellow" : "bg-muted"}`}
                  >
                    <div className={`w-2 h-2 rounded-full ${
                      phase.status === "live" || phase.status === "active" ? "bg-background" : "bg-muted-foreground"
                    }`} />
                  </div>

                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{phase.icon}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-muted-foreground">{phase.phase}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${config.className}`}>
                            {config.label}
                          </span>
                        </div>
                        <h3 className="font-orbitron font-bold text-foreground">{phase.title}</h3>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground glass-card px-3 py-1 rounded-full">
                      {phase.period}
                    </span>
                  </div>

                  <ul className="grid sm:grid-cols-2 gap-2">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          phase.status === "live" ? "bg-neon-green" :
                          phase.status === "active" ? "bg-neon-yellow" : "bg-muted-foreground"
                        }`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
