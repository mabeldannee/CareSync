const variants = {
  primary: 'bg-[rgba(46,204,155,0.15)] text-[#2ECC9B] border border-[rgba(46,204,155,0.3)]',
  success: 'bg-[rgba(46,204,155,0.15)] text-[#2ECC9B] border border-[rgba(46,204,155,0.3)]',
  warning: 'bg-[rgba(212,169,106,0.15)] text-[#D4A96A] border border-[rgba(212,169,106,0.3)]',
  coral: 'bg-[rgba(232,132,107,0.15)] text-[#E8846B] border border-[rgba(232,132,107,0.3)]',
  emerald: 'bg-[rgba(46,204,155,0.15)] text-[#2ECC9B] border border-[rgba(46,204,155,0.3)]',
  amber: 'bg-[rgba(212,169,106,0.15)] text-[#D4A96A] border border-[rgba(212,169,106,0.3)]',
  warm: 'bg-[rgba(138,133,125,0.15)] text-[#8A857D] border border-[rgba(138,133,125,0.3)]',
  default: 'bg-[rgba(138,133,125,0.15)] text-[#8A857D] border border-[rgba(138,133,125,0.3)]',
};

export function Badge({ children, variant = 'default', className = '' }) {
  const v = variants[variant] || variants.default;

  return (
    <span
      className={`
        inline-flex items-center justify-center px-4 py-1.5
        rounded-full text-xs font-semibold uppercase tracking-wider
        ${v} ${className}
      `}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  let v = 'default';
  if (status === 'Upcoming') v = 'primary';
  if (status === 'Completed') v = 'success';
  if (status === 'Cancelled') v = 'coral';

  const dotColor = status === 'Upcoming' ? '#2ECC9B' :
                   status === 'Completed' ? '#2ECC9B' :
                   status === 'Cancelled' ? '#E8846B' : '#8A857D';

  return (
    <div className="flex items-center gap-2">
      <span
        className="w-2 h-2 rounded-full animate-pulse"
        style={{
          backgroundColor: dotColor,
          boxShadow: `0 0 8px ${dotColor}`,
        }}
      />
      <Badge variant={v}>{status}</Badge>
    </div>
  );
}
