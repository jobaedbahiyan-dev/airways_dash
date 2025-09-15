import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from "recharts";

const data = [
  { name: "Heavy Jets", value: 58450, percentage: 45.5, color: "#1e3a8a" },
  { name: "Midsize Jets", value: 32112, percentage: 25, color: "#3b82f6" },
  { name: "Light Jets", value: 25690, percentage: 20, color: "#60a5fa" },
  { name: "Turboprops", value: 12198, percentage: 9.5, color: "#93c5fd" },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-4 rounded-xl shadow-2xl border border-gray-100 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: data.color }}
          ></div>
          <p className="text-sm font-semibold text-gray-800">{data.name}</p>
        </div>
        <p className="text-2xl font-bold text-gray-900">
          ${data.value.toLocaleString()}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {data.percentage}% of total revenue
        </p>
      </div>
    );
  }
  return null;
};

export default function PieChartComponent() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <defs>
          {data.map((item, index) => (
            <linearGradient
              key={index}
              id={`gradient-${index}`}
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0%" stopColor={item.color} stopOpacity={1} />
              <stop offset="100%" stopColor={item.color} stopOpacity={0.8} />
            </linearGradient>
          ))}
        </defs>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={120}
          paddingAngle={2}
          dataKey="value"
          className=" transition-transform duration-200"
        >
          {data.map((_, index) => (
            <Cell
              key={`cell-${index}`}
              fill={`url(#gradient-${index})`}
              stroke="#ffffff"
              strokeWidth={2}
              className="hover:opacity-80 transition-opacity duration-200"
            />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  );
}
