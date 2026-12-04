# SwiftKart — Live Order Tracking

A real-time order tracking interface built with React (Vite), JavaScript and
Tailwind CSS. It simulates a live food delivery for SwiftKart, a same-day
delivery service.

## What it shows

- **Order card** — Order #SK-7841 (Priya Sharma) with items, total ₹460 and
  the delivery address
- **Live courier tracking** — the courier starts 2.4 km away and moves closer
  by 0.1 km every 3 seconds, with a progress bar showing the delivery
  completion percentage; at 0.0 km the order becomes Delivered
- **Status timeline** — Order Placed → Preparing → Out for Delivery → Delivered
- **ETA countdown** — starts at 18 minutes, counting down 30 seconds every
  30 seconds

## UI isolation features

- **Skeleton loaders** while the order "loads" (simulated 2-second fetch) —
  never a blank page
- **Optimistic Cancel Order** — shows "Cancelling..." immediately and
  confirms after 1.5 seconds; a simulated 20% failure reverts the UI and
  shows the toast "Cancellation failed. Please try again."
- **Error Boundary** — catches errors and shows
  "Something went wrong. Please refresh the page." with a Try Again button
  (use the "Simulate Error (demo)" button to see it)
- **Simulate Offline toggle** — shows the banner
  "You are offline. Showing cached data." and disables Refresh
- **Debounced search** — the orders list filters 500ms after typing stops,
  with a "Searching..." indicator

## Structure

```
src/
  components/  OrderCard, StatusTimeline, CourierMap, ETACountdown,
               ErrorBoundary, SkeletonCard, CrashDemo
  context/     OrderContext (global state with React Context)
  hooks/       useDebounce, useOrderSimulation
  data/        orders.js
```

## Run it

```
npm install
npm run dev
```
