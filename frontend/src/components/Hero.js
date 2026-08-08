import { useState } from "react";
import API from "../services/api";
import AlertStatus from "./AlertStatus";
import {
  FaExclamationTriangle,
  FaMapMarkerAlt,
  FaAmbulance,
  FaCheckCircle,
} from "react-icons/fa";

function Hero() {
  const [result, setResult] = useState(null);
  const [alertId, setAlertId] = useState(null);

  const sendSOS = async () => {
    try {
      const response = await API.post("/sos", {
        userId: "user999",
        latitude: 11.0168,
        longitude: 76.9558,
      });

      setResult(response.data);
      setAlertId(response.data.alert._id);

      console.log(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to send SOS");
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        padding: "80px 20px",
        background: "var(--background)",
        color: "var(--text)",
        transition: "0.3s",
      }}
    >
      <h1
        style={{
          fontSize: "48px",
          color: "var(--heading)",
        }}
      >
        Stay Safe. Stay Connected.
      </h1>

      <p
        style={{
          fontSize: "20px",
          color: "var(--text)",
        }}
      >
        Instant emergency assistance when you need it the most.
      </p>

      <button
        onClick={sendSOS}
        style={{
          marginTop: "30px",
          padding: "18px 50px",
          background: "red",
          color: "white",
          fontSize: "22px",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <FaExclamationTriangle />
        Send SOS
      </button>

      {/* Live Alert Status */}
      <AlertStatus alertId={alertId} />

      {result && (
        <div
          style={{
            marginTop: "30px",
            background: "var(--card)",
            color: "var(--text)",
            padding: "20px",
            borderRadius: "10px",
            width: "500px",
            marginLeft: "auto",
            marginRight: "auto",
            boxShadow: "var(--shadow)",
            transition: "0.3s",
          }}
        >
          <h2
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              color: "#22c55e",
            }}
          >
            <FaCheckCircle />
            SOS Alert Sent Successfully
          </h2>

          <p>
            <strong>Alert ID:</strong> {alertId}
          </p>

          <p>
            <strong>Message:</strong> {result.message}
          </p>

          <p>
            <strong>Nearby Safe Points:</strong>{" "}
            {result.nearbySafePoints.length}
          </p>

          <p>
            <strong>Nearby Responders:</strong>{" "}
            {result.nearbyResponders.length}
          </p>

          <h3
            style={{
              marginTop: "20px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <FaMapMarkerAlt />
            Nearby Safe Points
          </h3>

          {result.nearbySafePoints.length > 0 ? (
            result.nearbySafePoints.map((point) => (
              <div
                key={point._id}
                style={{
                  border: "1px solid var(--border)",
                  background: "var(--background)",
                  color: "var(--text)",
                  padding: "10px",
                  marginTop: "10px",
                  borderRadius: "8px",
                  textAlign: "left",
                }}
              >
                <strong>{point.name}</strong>
                <br />
                Latitude: {point.latitude}
                <br />
                Longitude: {point.longitude}
              </div>
            ))
          ) : (
            <p>No nearby safe points found.</p>
          )}

          <h3
            style={{
              marginTop: "20px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <FaAmbulance />
            Nearby Responders
          </h3>

          {result.nearbyResponders.length > 0 ? (
            result.nearbyResponders.map((responder) => (
              <div
                key={responder._id}
                style={{
                  border: "1px solid var(--border)",
                  background: "var(--background)",
                  color: "var(--text)",
                  padding: "10px",
                  marginTop: "10px",
                  borderRadius: "8px",
                  textAlign: "left",
                }}
              >
                <strong>{responder.name}</strong>
                <br />
                Phone: {responder.phone}
              </div>
            ))
          ) : (
            <p>No nearby responders found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Hero;