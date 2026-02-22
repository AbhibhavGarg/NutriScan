import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { NutritionData } from "@/data/products";

interface NutritionChartProps {
  nutrition: NutritionData;
  size?: number;
}

const COLORS = ["#60a5fa", "#22c55e", "#f97316", "#facc15", "#e879f9"];
const LABELS = ["Carbs", "Protein", "Fats", "Sugar", "Sodium"];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-2 text-xs font-mono">
        <p style={{ color: payload[0].payload.fill }}>{payload[0].name}: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

const NutritionChart = ({ nutrition }: NutritionChartProps) => {
  const data = [
    { name: "Carbs", value: nutrition.carbs, fill: COLORS[0] },
    { name: "Protein", value: nutrition.protein, fill: COLORS[1] },
    { name: "Fats", value: nutrition.fats, fill: COLORS[2] },
    { name: "Sugar", value: nutrition.sugar, fill: COLORS[3] },
    { name: "Sodium", value: nutrition.sodium, fill: COLORS[4] },
  ];

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
            animationBegin={200}
            animationDuration={1200}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.fill}
                style={{ filter: `drop-shadow(0 0 6px ${entry.fill}80)` }}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 mt-2">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: item.fill, boxShadow: `0 0 6px ${item.fill}` }}
            />
            <span className="text-xs text-muted-foreground">{item.name}</span>
            <span className="text-xs font-mono ml-auto" style={{ color: item.fill }}>{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NutritionChart;
