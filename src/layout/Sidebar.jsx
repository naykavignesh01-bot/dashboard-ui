import { NavLink } from "react-router-dom";
import { MdDashboard, MdInventory2, MdPeople, MdClose } from "react-icons/md";
import "./Sidebar.css";

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      
      {/* Close button (mobile only) */}
      <div className="sidebar-top">
        <h2 className="sidebar-logo">👤 Admin</h2>

        <MdClose
          className="close-btn"
          onClick={() => setSidebarOpen(false)}
        />
      </div>

      <nav>
        <NavLink to="/dashboard/overview" className="sidebar-link">
          <MdDashboard />
          <span>Overview</span>
        </NavLink>

        <NavLink to="/dashboard/products" className="sidebar-link">
          <MdInventory2 />
          <span>Products</span>
        </NavLink>

        <NavLink to="/dashboard/users" className="sidebar-link">
          <MdPeople />
          <span>Users</span>
        </NavLink>
      </nav>
    </aside>
  );
}