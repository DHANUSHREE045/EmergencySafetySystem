import { useEffect, useMemo, useState } from "react";
import axios from "axios";

function AlertHistory() {
  const [alerts, setAlerts] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("Newest");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/alerts");
      setAlerts(res.data);
    } catch (err) {
      console.error("Error fetching alerts:", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredAlerts = useMemo(() => {
    let data = [...alerts];

    if (search.trim() !== "") {
      data = data.filter((alert) =>
        alert.userId?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter !== "All") {
      data = data.filter((alert) => alert.status === statusFilter);
    }

    data.sort((a, b) => {
      const d1 = new Date(a.createdAt);
      const d2 = new Date(b.createdAt);
      return sortOrder === "Newest" ? d2 - d1 : d1 - d2;
    });

    return data;
  }, [alerts, search, statusFilter, sortOrder]);

  const badgeColor = (status) => {
    switch (status) {
      case "Pending":
        return "#facc15";
      case "In Progress":
        return "#3b82f6";
      case "Resolved":
        return "#22c55e";
      case "False Alert":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "var(--background)",
        color: "var(--text)",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ color: "var(--heading)", marginBottom: "25px" }}>
        Alert History
      </h1>

      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          marginBottom: "25px",
        }}
      >
        <input
          type="text"
          placeholder="Search by User ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            minWidth: "220px",
          }}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          <option>All</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
          <option>False Alert</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          <option>Newest</option>
          <option>Oldest</option>
        </select>
      </div>

      {loading ? (
        <h3>Loading alerts...</h3>
      ) : filteredAlerts.length === 0 ? (
        <h3>No alerts found.</h3>
      ) : (
        filteredAlerts.map((alert) => (
          <div
            key={alert._id}
            style={{
              background: "var(--cardBackground)",
              padding: "18px",
              borderRadius: "12px",
              marginBottom: "18px",
              boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>User: {alert.userId}</h3>

            <p>
              <strong>Location:</strong>{" "}
              {alert.latitude}, {alert.longitude}
            </p>

            <p>
              <strong>Responder:</strong>{" "}
              {alert.assignedResponder || "Not Assigned"}
            </p>

            <p>
              <strong>Time:</strong>{" "}
              {new Date(alert.createdAt).toLocaleString()}
            </p>

            <span
              style={{
                background: badgeColor(alert.status),
                color: "#fff",
                padding: "6px 14px",
                borderRadius: "20px",
                fontWeight: "bold",
                display: "inline-block",
                marginTop: "10px",
              }}
            >
              {alert.status}
            </span>
          </div>
        ))
      )}
    </div>
  );
}

export default AlertHistory;