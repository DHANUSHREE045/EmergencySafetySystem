import { useEffect, useState } from "react";
import API from "../services/api";
import StatsCard from "../components/StatsCard";
import AlertCard from "../components/AlertCard";
import StatusPieChart from "../components/StatusPieChart";
import AlertsLineChart from "../components/AlertsLineChart";

import {
  FaBell,
  FaAmbulance,
  FaMapMarkerAlt,
  FaHourglassHalf,
  FaSpinner,
  FaCheckCircle,
  FaTimesCircle,
  FaServer,
  FaHistory,
} from "react-icons/fa";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
  loadDashboard();

  const interval = setInterval(() => {
    loadDashboard();
  }, 10000);

  return () => clearInterval(interval);
}, []);

  const loadDashboard = async () => {
    try {
      const response = await API.get("/dashboard");
      setDashboard(response.data);
    } catch (error) {
      console.error("Error loading dashboard:", error);
    }
  };

  if (!dashboard) {
    return (
      <h2
        style={{
          textAlign: "center",
          marginTop: "50px",
          color: "var(--text)",
        }}
      >
        Loading Dashboard...
      </h2>
    );
  }

  return (
    <div
      style={{
        padding: "40px",
        background: "var(--background)",
        color: "var(--text)",
        minHeight: "100vh",
        transition: "0.3s",
      }}
    >
      <h1
        style={{
          color: "var(--heading)",
          marginBottom: "30px",
        }}
      >
        Dashboard
      </h1>

      {/* Top Statistics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
        }}
      >
        <StatsCard
          title="Total Alerts"
          value={dashboard.totalAlerts}
          icon={<FaBell />}
        />

        <StatsCard
          title="Responders"
          value={dashboard.totalResponders}
          icon={<FaAmbulance />}
        />

        <StatsCard
          title="Safe Points"
          value={dashboard.totalSafePoints}
          icon={<FaMapMarkerAlt />}
        />

        <StatsCard
          title="Pending"
          value={dashboard.pendingAlerts}
          icon={<FaHourglassHalf />}
        />
      </div>

      {/* Bottom Statistics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <StatsCard
          title="In Progress"
          value={dashboard.inProgressAlerts}
          icon={<FaSpinner />}
        />

        <StatsCard
          title="Resolved"
          value={dashboard.resolvedAlerts}
          icon={<FaCheckCircle />}
        />

        <StatsCard
          title="False Alerts"
          value={dashboard.falseAlerts}
          icon={<FaTimesCircle />}
        />

        <StatsCard
          title="System"
          value="Online"
          icon={<FaServer />}
        />
      </div>

      {/* Charts */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(400px,1fr))",
          gap: "30px",
          marginTop: "50px",
        }}
      >
        <StatusPieChart
          data={dashboard.statusDistribution}
        />

        <AlertsLineChart
          data={dashboard.alertsPerDay}
        />
      </div>

      {/* Recent Alerts */}
      <h2
        style={{
          marginTop: "50px",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          color: "var(--heading)",
        }}
      >
        <FaHistory />
        Recent Alerts
      </h2>

      {dashboard.recentAlerts.length === 0 ? (
        <p>No recent alerts available.</p>
      ) : (
        dashboard.recentAlerts.map((alert) => (
          <AlertCard
            key={alert._id}
            alert={alert}
          />
        ))
      )}
    </div>
  );
}

export default Dashboard;