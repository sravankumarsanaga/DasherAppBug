import React, { useState, useEffect } from "react";
import MapView from "./MapView";

const BuggyDasherApp = () => {
  const [selectedZone, setSelectedZone] = useState(null);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [navigationTarget, setNavigationTarget] = useState("");
  const [carPosition, setCarPosition] = useState([37.76, -122.4194]); // Start south of SF
  const [isAnimating, setIsAnimating] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [hasHandledOrder, setHasHandledOrder] = useState(false);
  const [eta, setEta] = useState(0);

  const zones = [
    { id: 1, name: "Downtown Peak Area", location: "123 Main St, City Center" },
  ];
  const orders = [
    {
      id: 1,
      restaurant: "Sunset District Burger Joint",
      location: "456 Sunset Blvd, Sunset District",
    },
  ];

  const selectZone = (zone) => {
    setSelectedZone(zone);
    setNavigationTarget(zone.location);
    setIsAnimating(true); // Start dash animation
    setEta(30); // Set initial ETA
    console.log(`Navigating to peak area: ${zone.location}`);
  };

  const acceptOrder = (order) => {
    setCurrentOrder(order);
    setShowOrderModal(false);
    setHasHandledOrder(true);
    // BUG: No navigation update - car keeps going to peak
    console.log(
      `Order accepted: ${order.restaurant} at ${order.location} (but nav stuck!)`
    );
  };

  const declineOrder = () => {
    setShowOrderModal(false);
    setHasHandledOrder(true);
  };

  // Live simulation: After 5s of dashing, show order modal (only if not handled)
  useEffect(() => {
    if (isAnimating && !showOrderModal && !hasHandledOrder) {
      const timer = setTimeout(() => {
        setShowOrderModal(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isAnimating, showOrderModal, hasHandledOrder]);

  // Animate car position toward target (buggy: always peak, ignores order) - UPDATED: Added lng movement
  useEffect(() => {
    if (!isAnimating) return;

    const targetLat = 37.7749; // Always peak in buggy mode
    const targetLng = -122.4194;

    const interval = setInterval(() => {
      setCarPosition((prev) => {
        const newLat = prev[0] + (targetLat - prev[0]) * 0.01;
        const newLng = prev[1] + (targetLng - prev[1]) * 0.01;
        return [newLat, newLng];
      });
      setEta((prev) => Math.max(0, prev - 1));
    }, 500);

    return () => clearInterval(interval);
  }, [isAnimating]); // No navTarget dep - always peak

  useEffect(() => {
    if (selectedZone) {
      const interval = setInterval(() => {
        console.log(
          `En route to: ${navigationTarget} (buggy - no change on order)`
        );
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [selectedZone, navigationTarget]);

  return (
    <div className="dasher-app">
      {/* Full Map Background */}
      <MapView
        navigationTarget={navigationTarget}
        currentOrder={currentOrder}
        isBuggy={true}
        carPosition={carPosition}
        isAnimating={isAnimating}
      />

      {/* Zone Selection Overlay (Left) */}
      <div className="overlay-panel zone-panel">
        <section>
          <h3>Select Peak Zone</h3>
          <button onClick={() => selectZone(zones[0])} disabled={selectedZone}>
            Select {zones[0].name}
          </button>
          {selectedZone && <p>Zone: {selectedZone.name}</p>}
          {isAnimating && (
            <p>
              ETA: {eta}s <em>(Animating...)</em>
            </p>
          )}
        </section>
      </div>

      {/* Status Overlay (Bottom Center) */}
      <div className="overlay-panel status-panel">
        <section>
          <h3>Navigation Status</h3>
          <p>Current Target: {navigationTarget || "Select Zone"}</p>
          <p>
            <em>(Bug: Car won't redirect on order!)</em>
          </p>
        </section>
      </div>

      {/* Live Order Modal Popup */}
      {showOrderModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Incoming Order!</h3>
            <p>
              {orders[0].restaurant}
              <br />
              {orders[0].location}
              <br />
              ETA: 2 min
            </p>
            <button onClick={() => acceptOrder(orders[0])}>Accept Order</button>
            <button
              onClick={declineOrder}
              style={{ background: "#6c757d", marginTop: "5px" }}
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuggyDasherApp;
