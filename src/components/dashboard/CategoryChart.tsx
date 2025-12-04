import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const data = [
  { name: "Pottery", value: 35, color: "hsl(221, 83%, 53%)" },
  { name: "Textiles", value: 28, color: "hsl(38, 92%, 50%)" },
  { name: "Woodwork", value: 18, color: "hsl(142, 76%, 36%)" },
  { name: "Jewelry", value: 12, color: "hsl(262, 83%, 58%)" },
  { name: "Others", value: 7, color: "hsl(199, 89%, 48%)" },
];

export function CategoryChart() {
  return (
    <div className="rounded-xl bg-card p-6 shadow-soft">
      <div className="mb-4">
        <h3 className="font-display text-lg font-semibold text-card-foreground">
          Top Categories
        </h3>
        <p className="text-sm text-muted-foreground">Sales by craft type</p>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0, 0%, 100%)",
                border: "1px solid hsl(214, 32%, 91%)",
                borderRadius: "0.5rem",
                boxShadow: "0 4px 12px -2px rgba(0, 0, 0, 0.12)",
              }}
              formatter={(value: number) => [`${value}%`, "Share"]}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span className="text-sm text-muted-foreground">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
