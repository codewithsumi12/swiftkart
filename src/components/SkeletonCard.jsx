// SkeletonCard - a grey placeholder shown while the order
// data is "loading". The UI shows skeletons instead of a
// blank page (UI isolation).

export default function SkeletonCard({ lines = 4 }) {
  const rows = [];
  for (let i = 0; i < lines; i++) {
    rows.push(i);
  }
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="h-5 w-2/5 rounded bg-slate-200"></div>
      <div className="mt-3 h-3.5 w-3/5 rounded bg-slate-200"></div>
      <div className="mt-6 space-y-3">
        {rows.map((row) => (
          <div key={row} className="flex items-center justify-between">
            <div className="h-3.5 w-1/2 rounded bg-slate-200"></div>
            <div className="h-3.5 w-12 rounded bg-slate-200"></div>
          </div>
        ))}
      </div>
      <div className="mt-6 h-10 rounded-full bg-slate-200"></div>
    </div>
  );
}
