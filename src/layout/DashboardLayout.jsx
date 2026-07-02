import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden", // Added for better mobile handling
      }}
    >
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0, // Prevents overflow on small screens
        }}
      >
        <Header setSidebarOpen={setSidebarOpen} />

        <main
          style={{
            padding: "32px",
            background: "#f4f6f9",
            overflowY: "auto",
            overflowX: "hidden",
            flex: 1,
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}