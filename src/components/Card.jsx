export default function Card({ title, value, color = "#2563eb" }) {
  return (
    <div
      style={{
        background: "white",
        padding: "22px",
        borderRadius: "14px",
        boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
        borderLeft: `5px solid ${color}`,
        flex: 1,
        minWidth: "200px",
        transition: "0.3s",
      }}
      onMouseOver={(e) =>
        (e.currentTarget.style.transform = "translateY(-5px)")
      }
      onMouseOut={(e) =>
        (e.currentTarget.style.transform = "translateY(0)")
      }
    >
      <h4 style={{ margin: 0, color: "#6b7280" }}>{title}</h4>
      <h2 style={{ marginTop: "10px", fontSize: "28px" }}>{value}</h2>
    </div>
  );
}