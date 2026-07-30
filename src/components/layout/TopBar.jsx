import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/useAuthStore';

export function TopBar({ title, subtitle }) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuRef = useRef(null);

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'CS';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-[rgba(10,26,20,0.8)] backdrop-blur-md border-b border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1400px] w-full mx-auto px-8 sm:px-12 py-8 flex items-center justify-between">
        <div>
          {title && (
            <h1 className="text-4xl font-serif-display font-medium text-[#F0EDE6] tracking-tight">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-base font-medium text-[#8A857D] mt-1">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-4 relative" ref={menuRef}>
          {/* User avatar & dropdown toggle */}
          <button
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-3 cursor-pointer rounded-full focus:outline-none hover:bg-[rgba(255,255,255,0.05)] p-1.5 transition-colors border border-[rgba(255,255,255,0.08)]"
            aria-expanded={dropdownOpen}
            aria-haspopup="true"
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0"
              style={{
                background: 'rgba(46, 204, 155, 0.2)',
                color: '#2ECC9B',
                border: '1px solid rgba(46, 204, 155, 0.3)',
              }}
            >
              {initials}
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#8A857D] mr-2">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Dropdown Menu */}
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute right-0 top-14 w-64 rounded-2xl glass-card z-50 overflow-hidden shadow-2xl"
                style={{ background: 'rgba(14, 34, 26, 0.95)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="px-6 py-5 border-b border-[rgba(255,255,255,0.06)]">
                  <p className="text-base font-semibold text-[#F0EDE6] truncate leading-tight">{user?.name || 'Patient'}</p>
                  <p className="text-xs text-[#8A857D] mt-1">{user?.email || 'patient@caresync.app'}</p>
                </div>

                <div className="p-2">
                  <button
                    onClick={handleLogout}
                    className="
                      w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-[#E8846B]
                      hover:bg-[rgba(232,132,107,0.12)] transition-colors duration-150 cursor-pointer font-medium
                    "
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      <path d="M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Sign out</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
