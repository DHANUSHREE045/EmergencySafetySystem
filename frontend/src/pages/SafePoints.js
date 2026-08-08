import { useEffect, useState } from "react";
import API from "../services/api";
import SafePointCard from "../components/SafePointCard";
import MapView from "../components/MapView";
import RouteMap from "../components/RouteMap";

function SafePoints() {
  const [safePoints, setSafePoints] = useState([]);
  const [location, setLocation] = useState(null);
  const [selectedSafePoint, setSelectedSafePoint] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setLocation({ latitude, longitude });

        try {
          const response = await API.get("/safepoints", {
            params: {
              latitude,
              longitude,
            },
          });

          setSafePoints(response.data);
        } catch (error) {
          console.error(error);
        }
      },
      (error) => {
        console.error(error);
        alert("Unable to access your location.");
      }
    );
  }, []);

  return (
    <div
      style={{
        padding: "20px",
        background: "var(--background)",
        color: "var(--text)",
        minHeight: "100vh",
      }}
    >
      <h1>Nearby Safe Points</h1>

      {location && (
        <MapView
          safePoints={safePoints}
          userLocation={location}
        />
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {safePoints.map((point) => (
          <div
            key={point._id}
            onClick={() => setSelectedSafePoint(point)}
            style={{ cursor: "pointer" }}
          >
            <SafePointCard point={point} />
          </div>
        ))}
      </div>

      {selectedSafePoint && (
        <>
          <h2
            style={{
              marginTop: "40px",
              marginBottom: "15px",
            }}
          >
            Route to {selectedSafePoint.name}
          </h2>

          <RouteMap
            userLocation={location}
            safePoint={selectedSafePoint}
          />
        </>
      )}
    </div>
  );
}

export default SafePoints;