// OrderContext - the global state of the app, made with
// React Context. It holds the order simulation, the offline
// mode and the cancel-order flow, so every component reads
// the same state. All updates create new values instead of
// mutating the old state.

import { createContext, useContext, useState } from "react";
import useOrderSimulation from "../hooks/useOrderSimulation";

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [offline, setOffline] = useState(false);
  const [cancelState, setCancelState] = useState("none"); // none | cancelling | cancelled
  const [toast, setToast] = useState("");

  const simulation = useOrderSimulation(cancelState === "cancelled");

  // show a small toast message for a few seconds
  function showToast(message) {
    setToast(message);
    setTimeout(() => {
      setToast("");
    }, 3000);
  }

  // Cancel Order with an optimistic update:
  // the UI immediately shows "Cancelling..." and after
  // 1.5 seconds the cancel is confirmed. There is a
  // simulated 20% chance of failure - then the UI goes
  // back to normal and an error toast is shown.
  function cancelOrder() {
    if (cancelState !== "none" || simulation.delivered) return;
    setCancelState("cancelling");
    setTimeout(() => {
      const failed = Math.random() < 0.2; // 20% failure rate
      if (failed) {
        setCancelState("none");
        showToast("Cancellation failed. Please try again.");
      } else {
        setCancelState("cancelled");
        showToast("Order cancelled successfully.");
      }
    }, 1500);
  }

  const value = {
    loading: simulation.loading,
    distance: simulation.distance,
    etaSeconds: simulation.etaSeconds,
    delivered: simulation.delivered,
    progress: simulation.progress,
    stageIndex: simulation.stageIndex,
    refresh: simulation.refresh,
    offline: offline,
    setOffline: setOffline,
    cancelState: cancelState,
    cancelOrder: cancelOrder,
    toast: toast
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

// small helper so components can read the context easily
export function useOrder() {
  return useContext(OrderContext);
}
