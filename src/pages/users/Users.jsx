import { useMemo, useState } from "react";
import "./Users.css";

const users = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Patel",
    email: "priya.patel@gmail.com",
    role: "Customer",
    status: "Active",
  },
  {
    id: 3,
    name: "Amit Verma",
    email: "amit.verma@gmail.com",
    role: "Customer",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Sneha Gupta",
    email: "sneha.gupta@gmail.com",
    role: "Manager",
    status: "Active",
  },
  {
    id: 5,
    name: "Vikram Singh",
    email: "vikram.singh@gmail.com",
    role: "Customer",
    status: "Active",
  },
  {
    id: 6,
    name: "Neha Joshi",
    email: "neha.joshi@gmail.com",
    role: "Customer",
    status: "Inactive",
  },
  {
    id: 7,
    name: "Arjun Mehta",
    email: "arjun.mehta@gmail.com",
    role: "Manager",
    status: "Active",
  },
  {
    id: 8,
    name: "Anjali Roy",
    email: "anjali.roy@gmail.com",
    role: "Customer",
    status: "Active",
  },
  {
    id: 9,
    name: "Karan Malhotra",
    email: "karan@gmail.com",
    role: "Customer",
    status: "Inactive",
  },
  {
    id: 10,
    name: "Pooja Desai",
    email: "pooja@gmail.com",
    role: "Customer",
    status: "Active",
  },
];

export default function Users() {
  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const totalUsers = users.length;
  const activeUsers = users.filter((u) => u.status === "Active").length;
  const admins = users.filter((u) => u.role === "Admin").length;

  return (
    <div className="users-page">
      <h1>Users</h1>

      <div className="users-summary">
        <div className="summary-card">
          <h3>{totalUsers}</h3>
          <p>Total Users</p>
        </div>

        <div className="summary-card">
          <h3>{activeUsers}</h3>
          <p>Active Users</p>
        </div>

        <div className="summary-card">
          <h3>{admins}</h3>
          <p>Admins</p>
        </div>
      </div>

      <div className="users-toolbar">
        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="users-table-wrapper">
        <div className="users-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <span
                      className={
                        user.status === "Active"
                          ? "status active"
                          : "status inactive"
                      }
                    >
                      {user.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="5" className="no-data">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}