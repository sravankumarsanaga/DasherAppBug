import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMap,
  Icon,
} from "react-leaflet";

// Fix for default markers
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Custom Car Icon (inline SVG data URI - simple car shape, reliable no external load)
const carSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="red">
  <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 .99-.45.99-.99L6 18h12v2.01c0 .54.44.99.99.99h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.85 7h10.29l1.04 3H5.81l1.04-3zM19 17H5v-1h14v1z"/>
</svg>`;
const carIcon = new L.Icon({
  iconUrl: "data:image/svg+xml;base64," + btoa(carSvg),
  iconSize: [24, 24],
  iconAnchor: [12, 24],
  popupAnchor: [0, -24],
});

// Custom hook to recenter map and animate car
const MapUpdater = ({ targetLocation, carPosition, isAnimating }) => {
  const map = useMap();
  React.useEffect(() => {
    if (targetLocation) {
      map.setView(targetLocation, map.getZoom(), {
        animate: true,
        duration: 1,
      });
    }
    // Animate car if moving
    if (isAnimating) {
      const interval = setInterval(() => {
        // Simulate movement (in real app, use GPS)
        map.panBy([Math.random() * 10 - 5, Math.random() * 10 - 5], {
          duration: 0.5,
        });
      }, 500);
      return () => clearInterval(interval);
    }
  }, [targetLocation, carPosition, isAnimating, map]);
  return null;
};

const MapView = ({
  navigationTarget,
  currentOrder,
  isBuggy = false,
  carPosition,
  isAnimating,
}) => {
  // Simulated locations (lat/lng for SF area)
  const peakArea = [37.7749, -122.4194]; // Downtown Peak
  const restaurant = [37.762, -122.48]; // Sunset District
  const defaultCenter = [37.7749, -122.4194];

  // Simulated route paths
  const getRoutePath = (target) => {
    if (target === "123 Main St, City Center") {
      return [[carPosition[0], carPosition[1]], peakArea];
    } else {
      return [[carPosition[0], carPosition[1]], restaurant];
    }
  };

  // Determine center: Prioritize order unless buggy
  const effectiveCenter =
    navigationTarget === "123 Main St, City Center"
      ? peakArea
      : currentOrder && !isBuggy
      ? restaurant
      : defaultCenter;

  const routePath = getRoutePath(navigationTarget);

  return (
    <div className="map-container">
      <MapContainer
        center={effectiveCenter}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Peak Area Marker */}
        <Marker position={peakArea} title="Downtown Peak Area" />

        {/* Restaurant Marker (only if order accepted) */}
        {currentOrder && (
          <Marker position={restaurant} title="Sunset District Burger Joint" />
        )}

        {/* Dasher Car Marker */}
        <Marker position={carPosition} icon={carIcon} title="Your Car" />

        {/* Simulated Route Polyline (only if navigationTarget set) */}
        {navigationTarget && (
          <Polyline
            positions={routePath}
            color="red"
            weight={4}
            opacity={0.8}
            dashArray="10, 5" /* Dashed for "live" route */
          />
        )}

        {/* Dynamic recenter and animation hook */}
        <MapUpdater
          targetLocation={effectiveCenter}
          carPosition={carPosition}
          isAnimating={isAnimating}
        />
      </MapContainer>
    </div>
  );
};

export default MapView;
