const PALETTE = {
  emerald:  { bg: 'rgba(62,142,126,0.15)',  text: '#52A896', border: 'rgba(62,142,126,0.3)' },
  coral:    { bg: 'rgba(232,132,107,0.15)', text: '#E8846B', border: 'rgba(232,132,107,0.3)' },
  amber:    { bg: 'rgba(212,169,106,0.15)', text: '#D4A96A', border: 'rgba(212,169,106,0.3)' },
  warm:     { bg: 'rgba(139,134,128,0.15)', text: '#C4BDB4', border: 'rgba(139,134,128,0.3)' },
  upcoming: { bg: 'rgba(62,142,126,0.15)',  text: '#52A896', border: 'rgba(62,142,126,0.25)' },
  completed:{ bg: 'rgba(139,134,128,0.12)', text: '#8B8680', border: 'rgba(139,134,128,0.2)' },
  cancelled:{ bg: 'rgba(232,132,107,0.15)', text: '#E8846B', border: 'rgba(232,132,107,0.3)' },
};

export function Badge({ children, variant = 'emerald', className = '' }) {
  const p = PALETTE[variant] || PALETTE.emerald;
  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full
        text-[11px] font-medium tracking-wide border
        ${className}
      `}
      style={{ backgroundColor: p.bg, color: p.text, borderColor: p.border }}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  const variantMap = {
    Upcoming: 'upcoming',
    Completed: 'completed',
    Cancelled: 'cancelled',
  };
  return <Badge variant={variantMap[status] || 'warm'}>{status}</Badge>;
}
