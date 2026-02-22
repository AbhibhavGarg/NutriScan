import { useEffect, useState } from "react";
import { SafetyLevel, getSafetyColor } from "@/data/products";

interface SafetyMeterProps {
  score: number;
  level: SafetyLevel;
  size?: number;
}

const SafetyMeter = ({ score, level, size = 200 }: SafetyMeterProps) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const colors = getSafetyColor(level);

  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0;
      const step = score / 60;
      const interval = setInterval(() => {
        start += step;
        if (start >= score) {
          setAnimatedScore(score);
          clearInterval(interval);
        } else {
          setAnimatedScore(Math.round(start));
        }
      }, 16);
      return () => clearInterval(interval);
    }, 300);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = size * 0.38;
  const circumference = Math.PI * radius; // semi-circle circumference
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;
  const centerX = size / 2;
  const centerY = size * 0.55;

  const arcColor = level === "safe" ? "#22c55e" : level === "caution" ? "#facc15" : "#ef4444";
  const glowColor = level === "safe" ? "rgba(34,197,94,0.6)" : level === "caution" ? "rgba(250,204,21,0.6)" : "rgba(239,68,68,0.6)";

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size * 0.65 }}>
        <svg width={size} height={size * 0.65} viewBox={`0 0 ${size} ${size * 0.65}`}>
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="50%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
          </defs>

          {/* Background track */}
          <path
            d={`M ${centerX - radius} ${centerY} A ${radius} ${radius} 0 0 1 ${centerX + radius} ${centerY}`}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={size * 0.055}
            strokeLinecap="round"
          />

          {/* Colored arc */}
          <path
            d={`M ${centerX - radius} ${centerY} A ${radius} ${radius} 0 0 1 ${centerX + radius} ${centerY}`}
            fill="none"
            stroke={arcColor}
            strokeWidth={size * 0.055}
            strokeLinecap="round"
            strokeDasharray={`${circumference}`}
            strokeDashoffset={strokeDashoffset}
            filter="url(#glow)"
            style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)", transformOrigin: `${centerX}px ${centerY}px`, transform: "scaleX(-1)" }}
          />

          {/* Tick marks */}
          {[0, 25, 50, 75, 100].map((val) => {
            const angle = Math.PI - (val / 100) * Math.PI;
            const tickX = centerX + (radius + size * 0.06) * Math.cos(angle);
            const tickY = centerY - (radius + size * 0.06) * Math.sin(angle);
            return (
              <text
                key={val}
                x={tickX}
                y={tickY + 4}
                textAnchor="middle"
                fontSize={size * 0.055}
                fill="rgba(255,255,255,0.3)"
                fontFamily="JetBrains Mono"
              >
                {val}
              </text>
            );
          })}

          {/* Score label */}
          <text
            x={centerX}
            y={centerY - size * 0.05}
            textAnchor="middle"
            fontSize={size * 0.2}
            fontWeight="700"
            fill={arcColor}
            fontFamily="Orbitron"
            style={{ filter: `drop-shadow(0 0 8px ${glowColor})` }}
          >
            {animatedScore}
          </text>
          <text
            x={centerX}
            y={centerY + size * 0.05}
            textAnchor="middle"
            fontSize={size * 0.065}
            fill="rgba(255,255,255,0.5)"
            fontFamily="Inter"
            letterSpacing="2"
          >
            SAFETY SCORE
          </text>
        </svg>

        {/* Zone labels */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between px-2">
          <span className="text-xs text-neon-red font-mono" style={{ fontSize: size * 0.055 }}>HIGH RISK</span>
          <span className="text-xs text-neon-green font-mono" style={{ fontSize: size * 0.055 }}>SAFE</span>
        </div>
      </div>

      {/* Status badge */}
      <div className={`mt-3 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest ${colors.bg} ${colors.neon}`}>
        ● {level === "safe" ? "SAFE" : level === "caution" ? "CAUTION" : "HIGH RISK"}
      </div>
    </div>
  );
};

export default SafetyMeter;
