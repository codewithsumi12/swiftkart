// useOrderSimulation - simulates the live delivery.
// - "Fetching" the order takes 2 seconds (skeleton loaders
//   are shown during this time, never a blank page)
// - The courier distance starts at 2.4 km and drops by
//   0.1 km every 3 seconds until it reaches 0.0 km
// - The ETA starts at 18 minutes and drops by 30 seconds
//   every 30 seconds
// - When the distance reaches 0, the order is Delivered
// All updates use functional setState, as the state is
// updated from inside timers.

import { useEffect, useRef, useState } from "react";

export default function useOrderSimulation(cancelled) {
  const [loading, setLoading] = useState(true);
  const [distance, setDistance] = useState(2.4); // km away
  const [etaSeconds, setEtaSeconds] = useState(18 * 60); // 18 minutes
  const [delivered, setDelivered] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const distanceRef = useRef(2.4);

  // simulate fetching the order data (2 seconds)
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, [refreshKey]);

  // move the courier closer every 3 seconds
  useEffect(() => {
    if (cancelled || delivered) return;
    const timer = setInterval(() => {
      setDistance((prev) => {
        const next = Math.max(0, Math.round((prev - 0.1) * 10) / 10);
        distanceRef.current = next;
        if (next === 0) {
          setDelivered(true);
        }
        return next;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, [cancelled, delivered]);

  // count the ETA down by 30 seconds, every 30 seconds
  useEffect(() => {
    if (cancelled || delivered) return;
    const timer = setInterval(() => {
      setEtaSeconds((prev) => Math.max(0, prev - 30));
    }, 30000);
    return () => clearInterval(timer);
  }, [cancelled, delivered]);

  // the refresh button runs the fetch simulation again
  function refresh() {
    setRefreshKey((prev) => prev + 1);
  }

  // delivery progress in percent, from the distance covered
  const progress = Math.round(((2.4 - distance) / 2.4) * 100);

  // the current stage of the timeline
  const stageIndex = delivered ? 3 : 2; // starts at "Out for Delivery"

  return {
    loading: loading,
    distance: distance,
    etaSeconds: etaSeconds,
    delivered: delivered,
    progress: progress,
    stageIndex: stageIndex,
    refresh: refresh
  };
}
