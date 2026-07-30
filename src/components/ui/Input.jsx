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
          w-full px-4 pt-6 pb-2 rounded-[14px]
          bg-[rgba(34,51,48,0.8)] border transition-all duration-200
          text-[#FBF9F6] text-sm font-light
          placeholder-transparent
          ${error
            ? 'border-[#E8846B] focus:border-[#E8846B]'
            : 'border-[rgba(251,249,246,0.1)] focus:border-[#3E8E7E]'}
          focus:outline-none focus:ring-0
          focus:bg-[rgba(34,51,48,1)]
        `}
        placeholder={label}
        {...props}
      />
      <label
        htmlFor={id}
        className={`
          absolute left-4 pointer-events-none transition-all duration-200
          ${floated
            ? 'top-2 text-[10px] text-[#3E8E7E] font-medium tracking-wide uppercase'
            : 'top-1/2 -translate-y-1/2 text-sm text-[#8B8680]'}
        `}
      >
        {label}
      </label>
      {error && (
        <p className="mt-1 text-xs text-[#E8846B] pl-1">{error}</p>
      )}
    </div>
  );
}

export function Select({ label, children, className = '', error, id: externalId, ...props }) {
  const generatedId = useId();
  const id = externalId || generatedId;
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="block text-xs text-[#8B8680] font-medium uppercase tracking-wide mb-1.5 pl-1">
        {label}
      </label>
      <select
        id={id}
        className={`
          w-full px-4 py-3 rounded-[14px]
          bg-[rgba(34,51,48,0.8)] border border-[rgba(251,249,246,0.1)]
          text-[#FBF9F6] text-sm
          focus:outline-none focus:border-[#3E8E7E]
          transition-colors duration-200 cursor-pointer
          ${error ? 'border-[#E8846B]' : ''}
        `}
        {...props}
      >
        {children}
      </select>
      {error && <p className="mt-1 text-xs text-[#E8846B] pl-1">{error}</p>}
    </div>
  );
}
