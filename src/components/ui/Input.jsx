import { useId, useState } from 'react';

export function Input({
  label,
  error,
  className = '',
  type = 'text',
  id: externalId,
  ...props
}) {
  const generatedId = useId();
  const id = externalId || generatedId;
  const [focused, setFocused] = useState(false);
  const hasValue = props.value !== undefined ? String(props.value).length > 0 : false;
  const floated = focused || hasValue;

  return (
    <div className={`relative ${className}`}>
      <input
        id={id}
        type={type}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`
          w-full px-4 pt-6 pb-2 rounded-2xl
          bg-[rgba(14,34,26,0.55)] border transition-all duration-200
          text-[#F0EDE6] text-sm font-medium
          placeholder-transparent
          ${error
            ? 'border-[#E8846B] focus:border-[#E8846B]'
            : 'border-[rgba(255,255,255,0.06)] focus:border-[#2ECC9B] focus:shadow-[0_0_12px_rgba(46,204,155,0.2)]'}
          focus:outline-none focus:ring-0
          hover:border-[rgba(255,255,255,0.12)]
        `}
        placeholder={label}
        {...props}
      />
      <label
        htmlFor={id}
        className={`
          absolute left-4 pointer-events-none transition-all duration-200
          ${floated
            ? 'top-2 text-[11px] text-[#2ECC9B] font-semibold tracking-wide uppercase'
            : 'top-1/2 -translate-y-1/2 text-sm text-[#8A857D]'}
        `}
      >
        {label}
      </label>
      {error && (
        <p className="mt-1.5 text-xs text-[#E8846B] pl-2 font-medium">{error}</p>
      )}
    </div>
  );
}

export function Select({ label, children, className = '', error, id: externalId, ...props }) {
  const generatedId = useId();
  const id = externalId || generatedId;
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="block text-xs text-[#8A857D] font-semibold uppercase tracking-wider mb-2 pl-2">
        {label}
      </label>
      <select
        id={id}
        className={`
          w-full px-4 py-3.5 rounded-2xl
          bg-[rgba(14,34,26,0.9)] border border-[rgba(255,255,255,0.06)]
          text-[#F0EDE6] text-sm font-medium
          focus:outline-none focus:border-[#2ECC9B]
          transition-colors duration-200 cursor-pointer
          hover:border-[rgba(255,255,255,0.12)]
          ${error ? 'border-[#E8846B]' : ''}
        `}
        {...props}
      >
        {children}
      </select>
      {error && <p className="mt-1.5 text-xs text-[#E8846B] pl-2 font-medium">{error}</p>}
    </div>
  );
}
