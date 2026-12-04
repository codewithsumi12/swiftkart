// App - the SwiftKart live order tracking page.
// The layout is: header, offline banner (when simulated),
// the tracking dashboard (order card, timeline, courier
// map, ETA) and the orders list with debounced search.
// UI isolation: while data "loads", skeletons are shown;
// errors are caught by the ErrorBoundary.

import { useMemo, useState } from "react";
import { OrderProvider, useOrder } from "./context/OrderContext";
import useDebounce from "./hooks/useDebounce";
import { mainOrder, otherOrders } from "./data/orders";
import OrderCard from "./components/OrderCard";
import StatusTimeline from "./components/StatusTimeline";
import CourierMap from "./components/CourierMap";
import ETACountdown from "./components/ETACountdown";
import ErrorBoundary from "./components/ErrorBoundary";
import SkeletonCard from "./components/SkeletonCard";
import CrashDemo from "./components/CrashDemo";

// one row in the "Your Orders" list
function OrderRow({ order, live }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
      <div>
        <p className="font-bold">
          Order #{order.id}
          {live && (
            <span className="ml-2 rounded-full bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-700">
              LIVE TRACKING
            </span>
          )}
        </p>
        <p className="text-sm text-slate-500">
          {order.customer} — {order.items.map((i) => i.name).join(", ")}
        </p>
      </div>
      <div className="text-right">
        <p className="font-extrabold">₹{order.total}</p>
        <p className="text-xs font-medium text-slate-400">{order.status}</p>
      </div>
    </div>
  );
}

function Dashboard() {
  const { loading, offline, setOffline, refresh, toast, delivered, cancelState } =
    useOrder();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const searching = search !== debouncedSearch;

  // the list of orders the search runs on
  const allOrders = useMemo(() => {
    const main = {
      ...mainOrder,
      status:
        cancelState === "cancelled"
          ? "Cancelled"
          : delivered
            ? "Delivered"
            : "Out for Delivery"
    };
    return [main, ...otherOrders];
  }, [delivered, cancelState]);

  // filter the orders with the debounced search text
  const visibleOrders = useMemo(() => {
    const text = debouncedSearch.trim().toLowerCase();
    if (text === "") return allOrders;
    return allOrders.filter((order) => {
      const haystack = (
        order.id +
        " " +
        order.customer +
        " " +
        order.items.map((i) => i.name).join(" ") +
        " " +
        order.status
      ).toLowerCase();
      return haystack.includes(text);
    });
  }, [allOrders, debouncedSearch]);

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-16 sm:px-6">
      {/* header */}
      <header className="flex flex-wrap items-center justify-between gap-3 py-6">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Swift<span className="text-orange-600">Kart</span>
          </h1>
          <p className="text-sm text-slate-500">
            Same-day delivery, tracked live
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium">
            <span>Simulate Offline</span>
            <button
              role="switch"
              aria-checked={offline}
              onClick={() => setOffline((prev) => !prev)}
              className={
                "relative h-6 w-11 rounded-full transition " +
                (offline ? "bg-orange-500" : "bg-slate-300")
              }
            >
              <span
                className={
                  "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all " +
                  (offline ? "left-[22px]" : "left-0.5")
                }
              ></span>
            </button>
          </label>
          <button
            onClick={refresh}
            disabled={offline}
            className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Refresh
          </button>
          <ErrorBoundary>
            <CrashDemo />
          </ErrorBoundary>
        </div>
      </header>

      {/* offline banner */}
      {offline && (
        <div className="mb-6 rounded-xl bg-amber-100 px-4 py-3 text-center text-sm font-semibold text-amber-800">
          You are offline. Showing cached data.
        </div>
      )}

      {/* tracking dashboard */}
      <ErrorBoundary>
        {loading ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <SkeletonCard lines={4} />
            <div className="space-y-6">
              <SkeletonCard lines={3} />
              <SkeletonCard lines={2} />
            </div>
          </div>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <div className="space-y-6">
              <OrderCard />
              <ETACountdown />
            </div>
            <div className="space-y-6">
              <CourierMap />
              <StatusTimeline />
            </div>
          </div>
        )}
      </ErrorBoundary>

      {/* orders list with debounced search */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold">Your Orders</h2>
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search orders (id, customer, item...)"
              className="w-72 rounded-full border border-slate-300 bg-white py-2.5 pl-4 pr-24 text-sm outline-none focus:border-orange-500"
            />
            {searching && (
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-orange-600">
                Searching...
              </span>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {visibleOrders.map((order) => (
            <OrderRow
              key={order.id}
              order={order}
              live={order.id === mainOrder.id}
            />
          ))}
          {visibleOrders.length === 0 && (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center text-sm text-slate-500">
              No orders found for "{debouncedSearch}".
            </p>
          )}
        </div>
      </section>

      {/* toast */}
      {toast !== "" && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <OrderProvider>
      <Dashboard />
    </OrderProvider>
  );
}
