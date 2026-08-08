import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  useMap,
} from "react-leaflet";

import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function ChangeView({ center }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, 14);
  }, [center, map]);

  return null;
}

function MapView({ safePoints, userLocation }) {
  const center = [
    userLocation.latitude,
    userLocation.longitude,
  ];

  return (
    <MapContainer
      center={center}
      zoom={14}
      style={{
        height: "500px",
        width: "100%",
        borderRadius: "12px",
        marginBottom: "30px",
      }}
    >
      <ChangeView center={center} />

      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* User Location */}
      <Marker position={center}>
        <Popup>
          <strong>Your Current Location</strong>
        </Popup>
      </Marker>

      <Circle
        center={center}
        radius={200}
        pathOptions={{
          color: "#2563eb",
          fillColor: "#60a5fa",
          fillOpacity: 0.25,
        }}
      />

      {/* Safe Points */}
      {safePoints.map((point) => (
        <Marker
          key={point._id}
          position={[point.latitude, point.longitude]}
        >
          <Popup>
            <strong>{point.name}</strong>
            <br />
            {point.type}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default MapView;