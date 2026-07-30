import { motion } from 'framer-motion';

const ILLUSTRATIONS = {
  appointments: (
    <svg width="72" height="72" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="10" y="18" width="60" height="50" rx="12" fill="rgba(46,204,155,0.08)" stroke="rgba(46,204,155,0.3)" strokeWidth="1.5"/>
      <rect x="10" y="18" width="60" height="16" rx="12" fill="rgba(46,204,155,0.15)" stroke="none"/>
      <circle cx="24" cy="13" r="4" fill="none" stroke="#2ECC9B" strokeWidth="1.5"/>
      <circle cx="56" cy="13" r="4" fill="none" stroke="#2ECC9B" strokeWidth="1.5"/>
      <line x1="24" y1="13" x2="24" y2="20" stroke="#2ECC9B" strokeWidth="1.5"/>
      <line x1="56" y1="13" x2="56" y2="20" stroke="#2ECC9B" strokeWidth="1.5"/>
      <rect x="20" y="42" width="12" height="10" rx="3" fill="#2ECC9B"/>
      <rect x="38" y="42" width="12" height="10" rx="3" fill="rgba(46,204,155,0.3)"/>
      <rect x="20" y="58" width="12" height="4" rx="2" fill="rgba(46,204,155,0.3)"/>
    </svg>
  ),
  medicines: (
    <svg width="72" height="72" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="28" y="12" width="24" height="36" rx="12" fill="rgba(232,132,107,0.1)" stroke="rgba(232,132,107,0.35)" strokeWidth="1.5"/>
      <line x1="28" y1="30" x2="52" y2="30" stroke="#E8846B" strokeWidth="1.5"/>
      <circle cx="40" cy="21" r="3" fill="#E8846B"/>
      <rect x="14" y="56" width="20" height="12" rx="6" fill="rgba(212,169,106,0.15)" stroke="rgba(212,169,106,0.3)" strokeWidth="1.5"/>
      <rect x="46" y="56" width="20" height="12" rx="6" fill="rgba(46,204,155,0.15)" stroke="rgba(46,204,155,0.3)" strokeWidth="1.5"/>
    </svg>
  ),
  doctors: (
    <svg width="72" height="72" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="40" cy="26" r="14" fill="rgba(46,204,155,0.12)" stroke="rgba(46,204,155,0.3)" strokeWidth="1.5"/>
      <path d="M18 68c0-12 10-20 22-20s22 8 22 20" stroke="rgba(46,204,155,0.4)" strokeWidth="1.5" fill="none"/>
      <path d="M36 26h8M40 22v8" stroke="#2ECC9B" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  generic: (
    <svg width="72" height="72" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="40" cy="40" r="28" fill="rgba(46,204,155,0.08)" stroke="rgba(46,204,155,0.3)" strokeWidth="1.5"/>
      <path d="M30 40h20M40 30v20" stroke="#2ECC9B" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
};

export function EmptyState({ type = 'generic', title, message, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center py-16 px-8 text-center"
    >
      <div className="mb-4 opacity-90">
        {ILLUSTRATIONS[type] || ILLUSTRATIONS.generic}
      </div>
      <h3 className="text-2xl text-[#F0EDE6] mb-2 font-semibold font-serif-display">
        {title || 'Nothing here yet'}
      </h3>
      <p className="text-base text-[#8A857D] max-w-xs leading-relaxed font-medium">
        {message || 'Add something to get started.'}
      </p>
      {action && <div className="mt-8">{action}</div>}
    </motion.div>
  );
}
