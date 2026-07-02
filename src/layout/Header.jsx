import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdNotifications, MdSearch, MdMenu } from "react-icons/md";
import "./Header.css";

export default function Header({ setSidebarOpen }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key !== "Enter") return;

    const value = search.trim().toLowerCase();

    if (value === "overview" || value === "dashboard") {
      navigate("/dashboard/overview");
    } else if (value === "products") {
      navigate("/dashboard/products");
    } else if (value === "users") {
      navigate("/dashboard/users");
    }

    setSearch("");
  };

  return (
    <header className="header">
      
      {}
      <MdMenu
        className="menu-icon"
        onClick={() => setSidebarOpen(true)}
      />

      <div className="header-search">
        <MdSearch />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
          placeholder="Search..."
        />
      </div>

      <div className="header-right">
        <MdNotifications />
        <img src="https://i.pravatar.cc/100" />
      </div>
    </header>
  );
}