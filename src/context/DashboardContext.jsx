import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const DashboardContext = createContext();

export const useDashboard = () => useContext(DashboardContext);

export function DashboardProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);

      const users = await api.get("/users");
      const posts = await api.get("/posts");

      setStats({
        users: users.data.length,
        products: posts.data.length,
        revenue: users.data.length * 120,
        orders: posts.data.length * 3,
      });

      setError(null);
    } catch (err) {
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <DashboardContext.Provider value={{ loading, error, stats }}>
      {children}
    </DashboardContext.Provider>
  );
}