// OrderCard - shows the order details: order id, customer,
// items with prices, total and the delivery address.
// It also has the Cancel Order button (optimistic update).

import { useOrder } from "../context/OrderContext";
import { mainOrder } from "../data/orders";

export default function OrderCard() {
  const { cancelState, cancelOrder, delivered } = useOrder();
  const cancelled = cancelState === "cancelled";
  const cancelling = cancelState === "cancelling";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold">Order #SK-7841</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Customer: {mainOrder.customer}
          </p>
        </div>
        {cancelled ? (
          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
            Cancelled
          </span>
        ) : delivered ? (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
            Delivered
          </span>
        ) : (
          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
            Out for Delivery
          </span>
        )}
      </div>

      <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
          {mainOrder.items.length} items
        </p>
        {mainOrder.items.map((item) => (
          <div key={item.name} className="flex items-center justify-between text-sm">
            <span className="text-slate-700">
              {item.name}
              {item.quantity > 1 ? (
                <span className="text-slate-400"> x{item.quantity}</span>
              ) : null}
            </span>
            <span className="font-medium">₹{item.price}</span>
          </div>
        ))}
        <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-base font-extrabold">
          <span>Total</span>
          <span>₹{mainOrder.total}</span>
        </div>
      </div>

      <p className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
        <span className="font-semibold text-slate-800">Delivery Address:</span>{" "}
        {mainOrder.address}
      </p>

      {!cancelled && !delivered && (
        <button
          onClick={cancelOrder}
          disabled={cancelling}
          className="mt-5 w-full rounded-full border border-red-300 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-wait disabled:opacity-60"
        >
          {cancelling ? "Cancelling..." : "Cancel Order"}
        </button>
      )}
      {cancelling && (
        <p className="mt-2 text-center text-xs text-slate-400">
          Cancelling your order, please wait...
        </p>
      )}
    </div>
  );
}
