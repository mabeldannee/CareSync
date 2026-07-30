export function SkeletonCard() {
  return (
    <div className="bg-[#0E221A] rounded-2xl border border-[rgba(255,255,255,0.06)] p-8 flex flex-col justify-between" style={{ minHeight: 256 }}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="skeleton w-24 h-6 rounded-full" />
          <div className="skeleton w-16 h-5 rounded-full" />
        </div>
        <div className="skeleton w-3/4 h-7 rounded-xl" />
        <div className="skeleton w-1/2 h-5 rounded-lg" />
      </div>
      <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between mt-8">
        <div className="skeleton w-20 h-4 rounded-md" />
        <div className="skeleton w-16 h-4 rounded-md" />
      </div>
    </div>
  );
}

export function SkeletonRow({ count = 3 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
