// StatusTimeline - the 4 delivery stages of the order.
// Completed stages are filled, the current stage is
// highlighted, and upcoming stages are grey.

import { STAGES } from "../data/orders";
import { useOrder } from "../context/OrderContext";

export default function StatusTimeline() {
  const { stageIndex, delivered, cancelState } = useOrder();
  const cancelled = cancelState === "cancelled";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="font-bold">Delivery Status</h3>

      {cancelled ? (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          This order has been cancelled.
        </p>
      ) : (
        <ol className="mt-5 space-y-0">
          {STAGES.map((stage, index) => {
            const done = index < stageIndex || delivered;
            const current = index === stageIndex && !delivered;
            return (
              <li key={stage} className="relative flex gap-4 pb-7 last:pb-0">
                {index < STAGES.length - 1 && (
                  <span
                    className={
                      "absolute left-[13px] top-7 h-[calc(100%-24px)] w-0.5 " +
                      (done ? "bg-green-500" : "bg-slate-200")
                    }
                  />
                )}
                <span
                  className={
                    "z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold " +
                    (done
                      ? "bg-green-500 text-white"
                      : current
                        ? "bg-orange-500 text-white ring-4 ring-orange-100"
                        : "bg-slate-200 text-slate-500")
                  }
                >
                  {done ? "✓" : index + 1}
                </span>
                <div className="pt-0.5">
                  <p
                    className={
                      "text-sm font-semibold " +
                      (done || current ? "text-slate-900" : "text-slate-400")
                    }
                  >
                    {stage}
                  </p>
                  {current && (
                    <p className="text-xs font-medium text-orange-600">
                      In progress — your order is on the way
                    </p>
                  )}
                  {done && <p className="text-xs text-slate-400">Completed</p>}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
