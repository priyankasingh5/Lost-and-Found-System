import { useTranslation } from "react-i18next";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid,
  PieChart, Pie, Cell
} from "recharts";

export default function ChartsSection({ stats, monthlyData }) {
const { t } = useTranslation();
  const barData = [
    { name: "Lost", value: stats.lost },
    { name: "Found", value: stats.found }
  ];

  const pieData = [
    { name: "Pending", value: stats.pending },
    { name: "Resolved", value: stats.resolved }
  ];

  const COLORS = ["#facc15", "#22c55e"];

  return (
    <div className="grid grid-cols-3 gap-6">

      {/* 🔥 BAR CHART */}
      <div className="bg-[#0f172a] p-5 rounded-2xl shadow-lg">
        <h3 className="mb-3 text-gray-300">Items Overview</h3>

        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip contentStyle={{ backgroundColor: "#020617", border: "none" }} />
            <Bar dataKey="value" fill="#3b82f6" radius={[10,10,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 🔥 LINE CHART (REAL MONTHLY) */}
      <div className="bg-[#0f172a] p-5 rounded-2xl shadow-lg">
        <h3 className="mb-3 text-gray-300">Monthly Activity</h3>

        <ResponsiveContainer width="100%" height={220}>
          
  <LineChart data={monthlyData}>
    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
    <XAxis dataKey="month" stroke="#aaa" />
    <YAxis stroke="#aaa" />
    <Tooltip />
    <Line
      type="monotone"
      dataKey="value"
      stroke="#22c55e"
      strokeWidth={3}
    />
  </LineChart>
</ResponsiveContainer>
      </div>

      {/* 🔥 PIE CHART */}
      <div className="bg-[#0f172a] p-5 rounded-2xl shadow-lg">
        <h3 className="mb-3 text-gray-300">Distribution</h3>

        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              outerRadius={80}
              innerRadius={40}   // 🔥 donut effect
              paddingAngle={5}
            >
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: "#020617", border: "none" }} />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}