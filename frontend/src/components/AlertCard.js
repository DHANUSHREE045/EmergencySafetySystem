function AlertCard({ alert }) {
  return (
    <div
      style={{
        background: "var(--card)",
        color: "var(--text)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "15px",
        boxShadow: "var(--shadow)",
      }}
    >
      <h3>User: {alert.userId}</h3>

      <p>
        <strong>Status:</strong> {alert.status}
      </p>

      <p>
        <strong>Latitude:</strong> {alert.latitude}
      </p>

      <p>
        <strong>Longitude:</strong> {alert.longitude}
      </p>

      <p>
        <strong>Time:</strong>{" "}
        {new Date(alert.createdAt).toLocaleString()}
      </p>
    </div>
  );
}

export default AlertCard;