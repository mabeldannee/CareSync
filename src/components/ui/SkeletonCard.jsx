export function SkeletonCard({ className = '', style }) {
  return (
    <div
      className={`glass-card overflow-hidden ${className}`}
      style={style}
      aria-hidden="true"
    >
      <div className="p-5 space-y-3">
        <div className="skeleton h-3 w-1/3 rounded-full" />
        <div className="skeleton h-5 w-2/3 rounded-full" />
        <div className="skeleton h-3 w-1/2 rounded-full" />
        <div className="pt-2 flex gap-2">
          <div className="skeleton h-6 w-16 rounded-full" />
          <div className="skeleton h-6 w-20 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonRow({ count = 3 }) {
  return (
    <div className="scroll-row">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard
          key={i}
          className="flex-shrink-0"
          style={{ width: 260, minHeight: 140 }}
        />
      ))}
    </div>
  );
}

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} style={{ minHeight: 120 }} />
      ))}
    </div>
  );
}

export function SkeletonText({ lines = 3, className = '' }) {
  return (
    <div className={`space-y-2 ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton rounded-full"
          style={{ height: 12, width: `${100 - i * 15}%` }}
        />
      ))}
    </div>
  );
}
