// CourierMap - a simple live view of the courier.
// The courier dot moves along the route as the distance
// decreases (updates come from the simulation every
// 3 seconds). Also shows the progress bar with the
// delivery completion percentage.

import { useOrder } from "../context/OrderContext";

export default function CourierMap() {
  const { distance, progress, delivered, cancelState } = useOrder();
  const cancelled = cancelState === "cancelled";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-bold">Live Courier Tracking</h3>
        {!delivered && !cancelled && (
          <span className="flex items-center gap-1.5 text-xs font-bold text-red-600">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500"></span>
            </span>
            LIVE
          </span>
        )}
      </div>

      {/* the route - restaurant on the left, home on the right */}
      <div className="relative mt-8 mb-2 px-1">
        <div className="h-2 rounded-full bg-slate-200">
          <div
            className="h-2 rounded-full bg-orange-500 transition-all duration-1000"
            style={{ width: progress + "%" }}
          ></div>
        </div>
        <div
          className="absolute -top-[13px] flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-base shadow-md transition-all duration-1000"
          style={{ left: "calc(" + progress + "% - 18px)" }}
          title="Courier"
        >
          🛵
        </div>
        <div className="mt-4 flex justify-between text-xs font-medium text-slate-500">
          <span>🍽️ Restaurant</span>
          <span>🏠 {delivered ? "Delivered" : "Your Home"}</span>
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Courier distance
          </p>
          {cancelled ? (
            <p className="mt-1 text-lg font-extrabold text-red-600">Cancelled</p>
          ) : delivered ? (
            <p className="mt-1 text-lg font-extrabold text-green-600">Delivered</p>
          ) : (
            <p className="mt-1 text-lg font-extrabold">
              {distance.toFixed(1)} km away
            </p>
          )}
        </div>
        <div className="text-right">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Progress
          </p>
          <p className="mt-1 text-lg font-extrabold text-orange-600">
            {delivered ? 100 : progress}%
          </p>
        </div>
      </div>

      {/* progress bar */}
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
        <div
          className={
            "h-full rounded-full transition-all duration-1000 " +
            (delivered ? "bg-green-500" : "bg-orange-500")
          }
          style={{ width: (delivered ? 100 : progress) + "%" }}
        ></div>
      </div>
      <p className="mt-2 text-xs text-slate-400">
        Delivery completion: {delivered ? 100 : progress}%
      </p>
    </div>
  );
}
