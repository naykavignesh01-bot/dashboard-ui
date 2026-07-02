import Card from "../../components/Card";
import Charts from "../../components/Charts";
import Loader from "../../components/Loader";
import Error from "../../components/Error";
import { useDashboard } from "../../context/DashboardContext";

export default function Overview() {
  const { loading, error, stats } = useDashboard();

  if (loading) return <Loader />;

  if (error) return <Error message={error} />;

  return (
    <div className="overview-page">
      {}
      <div
        style={{
          marginBottom: "30px",
        }}
      >
        <h2
          style={{
            margin: "-10px 0 0 0",
            marginright: "10px",
            fontSize: "28px",
            fontWeight: "700",
            letterSpacing: "0.5px",
            fontFamily: "Inter, sans-serif",
            color: "#111827",
          }}
        >
          Dashboard Overview
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        <Card
          title="Total Users"
          value={stats.users}
          color="#2563eb"
        />

        <Card
          title="Products"
          value={stats.products}
          color="#16a34a"
        />

        <Card
          title="Revenue"
          value={new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
          }).format(stats.revenue)}
          color="#f59e0b"
        />

        <Card
          title="Orders"
          value={stats.orders}
          color="#ef4444"
        />
      </div>

      <div
        style={{
          marginTop: "40px",
          background: "#ffffff",
          padding: "20px",
          borderRadius: "14px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
        }}
      >
        <h3
          style={{
            margin: "0 0 20px",
            fontSize: "18px",
            fontWeight: "600",
            color: "#111827",
          }}
        >
          Analytics
        </h3>

        <Charts />
      </div>
    </div>
  );
}