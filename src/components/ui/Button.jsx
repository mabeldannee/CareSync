import { motion } from 'framer-motion';

const variants = {
  primary: {
    base: 'bg-[#2ECC9B] text-[#060E0B] hover:bg-[#1E8E6E] hover:shadow-[0_0_24px_rgba(46,204,155,0.35)]',
    glow: '',
  },
  ghost: {
    base: 'bg-transparent text-[#F0EDE6] border border-[rgba(255,255,255,0.12)] hover:bg-[rgba(46,204,155,0.12)] hover:border-[#2ECC9B]',
    glow: '',
  },
  coral: {
    base: 'bg-[#E8846B] text-[#060E0B] hover:bg-[#ef9982] hover:shadow-[0_0_24px_rgba(232,132,107,0.35)] font-semibold',
    glow: '',
  },
  subtle: {
    base: 'bg-[rgba(46,204,155,0.15)] text-[#2ECC9B] hover:bg-[rgba(46,204,155,0.25)] border border-[rgba(46,204,155,0.2)]',
    glow: '',
  },
};

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-3.5 text-base',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  loading = false,
  disabled = false,
  onClick,
  type = 'button',
  ...props
}) {
  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`
        inline-flex items-center justify-center gap-2
        font-medium rounded-full transition-all duration-200
        disabled:opacity-40 disabled:cursor-not-allowed
        cursor-pointer select-none
        ${v.base} ${v.glow} ${s} ${className}
      `}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          {children}
        </span>
      ) : children}
    </motion.button>
  );
}
