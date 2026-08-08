import {
  FaExclamationTriangle,
  FaMapMarkerAlt,
  FaAmbulance,
  FaPhoneAlt,
} from "react-icons/fa";

function Features() {
  return (
    <div
      style={{
        padding: "60px 20px",
        textAlign: "center",
        background: "var(--background)",
        color: "var(--text)",
        transition: "0.3s",
      }}
    >
      <h2
        style={{
          color: "var(--heading)",
          fontSize: "36px",
          marginBottom: "10px",
        }}
      >
        Our Features
      </h2>

      <p
        style={{
          color: "var(--text)",
          marginBottom: "40px",
          fontSize: "18px",
        }}
      >
        Intelligent emergency response services designed to keep you safe.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        {/* SOS Alert */}
        <div
          style={{
            width: "220px",
            padding: "25px",
            borderRadius: "12px",
            background: "var(--card)",
            color: "var(--text)",
            boxShadow: "var(--shadow)",
            border: "1px solid var(--border)",
            transition: "0.3s",
          }}
        >
          <FaExclamationTriangle
            size={40}
            color="red"
            style={{ marginBottom: "15px" }}
          />

          <h3 style={{ marginBottom: "10px" }}>SOS Alert</h3>

          <p>Send emergency alerts instantly with one click.</p>
        </div>

        {/* Safe Points */}
        <div
          style={{
            width: "220px",
            padding: "25px",
            borderRadius: "12px",
            background: "var(--card)",
            color: "var(--text)",
            boxShadow: "var(--shadow)",
            border: "1px solid var(--border)",
            transition: "0.3s",
          }}
        >
          <FaMapMarkerAlt
            size={40}
            color="#1e88e5"
            style={{ marginBottom: "15px" }}
          />

          <h3 style={{ marginBottom: "10px" }}>Safe Points</h3>

          <p>Locate nearby safe places during emergencies.</p>
        </div>

        {/* Responders */}
        <div
          style={{
            width: "220px",
            padding: "25px",
            borderRadius: "12px",
            background: "var(--card)",
            color: "var(--text)",
            boxShadow: "var(--shadow)",
            border: "1px solid var(--border)",
            transition: "0.3s",
          }}
        >
          <FaAmbulance
            size={40}
            color="#43a047"
            style={{ marginBottom: "15px" }}
          />

          <h3 style={{ marginBottom: "10px" }}>Responders</h3>

          <p>Quick responder assignment for immediate assistance.</p>
        </div>

        {/* Emergency Contacts */}
        <div
          style={{
            width: "220px",
            padding: "25px",
            borderRadius: "12px",
            background: "var(--card)",
            color: "var(--text)",
            boxShadow: "var(--shadow)",
            border: "1px solid var(--border)",
            transition: "0.3s",
          }}
        >
          <FaPhoneAlt
            size={40}
            color="#fb8c00"
            style={{ marginBottom: "15px" }}
          />

          <h3 style={{ marginBottom: "10px" }}>Emergency Contacts</h3>

          <p>Reach your trusted contacts instantly when needed.</p>
        </div>
      </div>
    </div>
  );
}

export default Features;