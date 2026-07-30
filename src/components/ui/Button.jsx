import { motion } from 'framer-motion';

const variants = {
  primary: {
    base: 'bg-[#3E8E7E] text-[#FBF9F6] hover:bg-[#52A896] active:bg-[#2D6B5E]',
    glow: 'shadow-[0_0_20px_rgba(62,142,126,0.4)]',
  },
  ghost: {
    base: 'bg-transparent text-[#FBF9F6] border border-[rgba(251,249,246,0.12)] hover:bg-[rgba(251,249,246,0.06)]',
    glow: '',
  },
  coral: {
    base: 'bg-[#E8846B] text-[#FBF9F6] hover:bg-[#F09880] active:bg-[#C4614A]',
    glow: 'shadow-[0_0_20px_rgba(232,132,107,0.4)]',
  },
  subtle: {
    base: 'bg-[rgba(62,142,126,0.12)] text-[#52A896] hover:bg-[rgba(62,142,126,0.2)]',
    glow: '',
  },
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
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
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`
        inline-flex items-center justify-center gap-2
        font-medium rounded-[12px] transition-colors duration-200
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
