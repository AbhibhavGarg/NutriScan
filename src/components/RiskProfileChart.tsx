import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from "recharts";
import { RiskProfile, getSafetyColor } from "@/data/products";

interface RiskProfileChartProps {
  profiles: RiskProfile[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const profile = payload[0]?.payload;
    if (!profile) return null;
    const colors = getSafetyColor(profile.risk);
    return (
      <div className="glass-card p-3 text-xs max-w-[180px]">
        <p className={`font-bold mb-1 ${colors.text}`}>{profile.emoji} {profile.label}</p>
        <p className="text-muted-foreground">{profile.note}</p>
      </div>
    );
  }
  return null;
};

const RiskProfileChart = ({ profiles }: RiskProfileChartProps) => {
  const data = profiles.map((p) => ({
    label: `${p.emoji} ${p.label}`,
    score: p.score,
    risk: p.risk,
    note: p.note,
    emoji: p.emoji,
  }));

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={220}>
        <RadarChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
          <PolarGrid stroke="rgba(255,255,255,0.08)" />
          <PolarAngleAxis
            dataKey="label"
            tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 10, fontFamily: "Inter" }}
          />
          <Radar
            name="Risk Score"
            dataKey="score"
            stroke="#22c55e"
            fill="#22c55e"
            fillOpacity={0.15}
            strokeWidth={2}
            dot={{ fill: "#22c55e", r: 4, strokeWidth: 0 }}
            animationBegin={300}
            animationDuration={1200}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>

      {/* Risk badges grid */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-3">
        {profiles.map((profile) => {
          const colors = getSafetyColor(profile.risk);
          return (
            <div key={profile.label} className={`glass-card p-2 text-center rounded-lg ${colors.bg}`}>
              <div className="text-lg">{profile.emoji}</div>
              <div className="text-xs font-semibold mt-0.5" style={{ color: colors.hex }}>
                {profile.label}
              </div>
              <div className={`text-xs font-mono font-bold`} style={{ color: colors.hex }}>
                {profile.score}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RiskProfileChart;
