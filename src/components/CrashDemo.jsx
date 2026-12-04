// CrashDemo - a tiny component that throws an error when
// its button is clicked. It exists only to demonstrate
// that the ErrorBoundary catches errors and shows the
// fallback UI instead of a blank page.

import { useState } from "react";

export default function CrashDemo() {
  const [crashed, setCrashed] = useState(false);

  if (crashed) {
    throw new Error("Simulated error for the Error Boundary demo");
  }

  return (
    <button
      onClick={() => setCrashed(true)}
      className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100"
    >
      Simulate Error (demo)
    </button>
  );
}
