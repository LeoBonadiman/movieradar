export default function SkeletonCard() {
  return (
    <div className="rounded-xl overflow-hidden border border-white/10 bg-slate-800/40 animate-pulse">
      <div className="w-full aspect-[2/3] bg-slate-700/60" />
      <div className="p-3 space-y-2">
        <div className="h-4 bg-slate-700/60 rounded" />
        <div className="h-3 w-2/3 bg-slate-700/50 rounded" />
      </div>
    </div>
  );
}
