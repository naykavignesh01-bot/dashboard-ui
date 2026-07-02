import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const lineData = [
  { name: "Mon", revenue: 400 },
  { name: "Tue", revenue: 300 },
  { name: "Wed", revenue: 600 },
  { name: "Thu", revenue: 200 },
  { name: "Fri", revenue: 700 },
];

const barData = [
  { name: "Users", value: 120 },
  { name: "Products", value: 80 },
];

const pieData = [
  { name: "Active", value: 70 },
  { name: "Inactive", value: 30 },
];

const COLORS = ["#2563eb", "#f59e0b"];

export default function Charts() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      <div style={cardStyle}>
        <h4 style={titleStyle}>Revenue Trend</h4>

        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={lineData}>
            <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={cardStyle}>
        <h4 style={titleStyle}>Users vs Products</h4>

        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={barData}>
            <Bar dataKey="value" fill="#16a34a" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={cardStyle}>
        <h4 style={titleStyle}>User Status</h4>

        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={pieData} dataKey="value" outerRadius={80}>
              {pieData.map((_, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
};

const titleStyle = {
  marginBottom: "10px",
  fontSize: "16px",
  color: "#111827",
};