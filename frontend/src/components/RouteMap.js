import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function Routing({ userLocation, safePoint }) {
  const map = useMap();

  useEffect(() => {
    if (!userLocation || !safePoint) return;

    const routing = L.Routing.control({
      waypoints: [
        L.latLng(userLocation.latitude, userLocation.longitude),
        L.latLng(safePoint.latitude, safePoint.longitude),
      ],

      lineOptions: {
        styles: [
          {
            color: "#2563eb",
            weight: 6,
          },
        ],
      },

      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false,
    }).addTo(map);

    return () => map.removeControl(routing);
  }, [map, userLocation, safePoint]);

  return null;
}

export default function RouteMap({ userLocation, safePoint }) {
  if (!userLocation || !safePoint) return null;

  return (
    <MapContainer
      center={[userLocation.latitude, userLocation.longitude]}
      zoom={14}
      style={{
        height: "500px",
        width: "100%",
        borderRadius: "12px",
      }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <Marker
        position={[userLocation.latitude, userLocation.longitude]}
      />

      <Marker
        position={[safePoint.latitude, safePoint.longitude]}
      />

      <Routing
        userLocation={userLocation}
        safePoint={safePoint}
      />
    </MapContainer>
  );
}