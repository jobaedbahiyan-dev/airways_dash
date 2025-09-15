import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", revenue: 45000 },
  { name: "Feb", revenue: 52000 },
  { name: "Mar", revenue: 68000 },
  { name: "Apr", revenue: 85000 },
  { name: "May", revenue: 35000 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-2xl border border-gray-100 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
          <p className="text-sm font-semibold text-gray-800">{label}</p>
        </div>
        <p className="text-2xl font-bold text-gray-900">
          ${payload[0].value.toLocaleString()}
        </p>
        <p className="text-xs text-gray-500 mt-1">Monthly Revenue</p>
      </div>
    );
  }
  return null;
};

export default function LineChartComponent() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
      >
        <defs>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#f1f5f9"
          strokeOpacity={0.5}
        />
        <XAxis
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: "#64748b" }}
          tickMargin={10}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: "#64748b" }}
          tickMargin={10}
          tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke="url(#lineGradient)"
          strokeWidth={4}
          dot={{
            fill: "#3b82f6",
            strokeWidth: 3,
            r: 6,
            stroke: "#ffffff",
            className: "hover:r-8 transition-all duration-200",
          }}
          activeDot={{
            r: 8,
            fill: "#3b82f6",
            stroke: "#ffffff",
            strokeWidth: 3,
            className: "drop-shadow-lg",
          }}
          className="drop-shadow-sm"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
