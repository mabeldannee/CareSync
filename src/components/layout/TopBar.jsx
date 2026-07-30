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
    <header
      className="sticky top-0 z-30 px-8 py-4 flex items-center justify-between"
      style={{
        background: 'rgba(15,30,28,0.8)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(251,249,246,0.05)',
      }}
    >
      <div>
        {title && (
          <h1
            className="text-xl text-[#FBF9F6] leading-tight"
            style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
          >
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="text-xs text-[#8B8680] mt-0.5">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3 relative" ref={menuRef}>
        {/* Quick logout button */}
        <button
          onClick={handleLogout}
          className="
            hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px]
            text-xs font-medium text-[#8B8680] hover:text-[#E8846B]
            bg-[rgba(251,249,246,0.04)] hover:bg-[rgba(232,132,107,0.1)]
            border border-[rgba(251,249,246,0.08)] hover:border-[rgba(232,132,107,0.25)]
            transition-all duration-200 cursor-pointer
          "
          aria-label="Log out"
        >
          <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
            <path d="M7 2H3a1 1 0 00-1 1v12a1 1 0 001 1h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M12 5l4 4-4 4M16 9H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Log out</span>
        </button>

        {/* User avatar & dropdown toggle */}
        <button
          onClick={() => setDropdownOpen((prev) => !prev)}
          className="flex items-center gap-2 cursor-pointer rounded-full focus:outline-none"
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 transition-transform duration-200 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #3E8E7E 0%, #2D6B5E 100%)',
              color: '#FBF9F6',
              boxShadow: '0 0 12px rgba(62,142,126,0.3)',
            }}
            aria-label={`${user?.name || 'User'}'s avatar`}
          >
            {initials}
          </div>
        </button>

        {/* Dropdown Menu */}
        <AnimatePresence>
          {dropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-11 w-48 py-2 rounded-[14px] glass-card shadow-2xl z-50 overflow-hidden"
              style={{
                background: 'rgba(22,36,34,0.95)',
                border: '1px solid rgba(251,249,246,0.1)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <div className="px-4 py-2 border-b border-[rgba(251,249,246,0.06)]">
                <p className="text-xs text-[#52A896] uppercase tracking-wider font-semibold">Signed in as</p>
                <p className="text-sm font-medium text-[#FBF9F6] truncate">{user?.name || 'Patient'}</p>
                {user?.email && <p className="text-xs text-[#8B8680] truncate">{user.email}</p>}
              </div>

              <button
                onClick={handleLogout}
                className="
                  w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-[#E8846B]
                  hover:bg-[rgba(232,132,107,0.12)] transition-colors duration-150 cursor-pointer font-medium
                "
              >
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                  <path d="M7 2H3a1 1 0 00-1 1v12a1 1 0 001 1h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M12 5l4 4-4 4M16 9H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Log out</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

