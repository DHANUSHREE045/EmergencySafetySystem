import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

function AlertStatus({ alertId }) {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!alertId) return;

    const fetchStatus = async () => {
      try {
        const res = await axios.get(`${API}/alert/${alertId}`);

        setStatus(res.data.status);

        // Stop polling once the alert reaches a final state
        if (
          res.data.status === "Resolved" ||
          res.data.status === "False Alert"
        ) {
          clearInterval(interval);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchStatus();

    const interval = setInterval(fetchStatus, 3000);

    return () => clearInterval(interval);
  }, [alertId]);

  if (!alertId) return null;

  let bgColor = "#f59e0b";

  if (status === "In Progress") bgColor = "#3b82f6";
  if (status === "Resolved") bgColor = "#22c55e";
  if (status === "False Alert") bgColor = "#ef4444";

  return (
    <div
      style={{
        marginTop: "20px",
        padding: "15px",
        borderRadius: "10px",
        background: bgColor,
        color: "white",
        fontWeight: "bold",
        textAlign: "center",
        fontSize: "18px",
      }}
    >
      Alert Status: {status}
    </div>
  );
}

export default AlertStatus;