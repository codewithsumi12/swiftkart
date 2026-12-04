// ETACountdown - shows the estimated time of arrival.
// Starts at 18 minutes and counts down (the value comes
// from the simulation, dropping 30 seconds every
// 30 seconds).

import { useOrder } from "../context/OrderContext";

export default function ETACountdown() {
  const { etaSeconds, delivered, cancelState } = useOrder();
  const cancelled = cancelState === "cancelled";

  const minutes = Math.floor(etaSeconds / 60);
  const seconds = etaSeconds % 60;
  const timeText =
    minutes + ":" + (seconds < 10 ? "0" + seconds : seconds) + " min";

  return (
    <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
        Estimated arrival
      </p>
      {cancelled ? (
        <p className="mt-2 text-3xl font-extrabold text-red-400">Cancelled</p>
      ) : delivered ? (
        <p className="mt-2 text-3xl font-extrabold text-green-400">
          Delivered 🎉
        </p>
      ) : (
        <>
          <p className="mt-2 text-4xl font-extrabold tabular-nums">{timeText}</p>
          <p className="mt-1 text-sm text-slate-400">
            Your courier is on the way. Please keep your phone nearby.
          </p>
        </>
      )}
    </div>
  );
}
