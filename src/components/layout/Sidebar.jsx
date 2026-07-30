import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/useAuthStore';

const NAV_ITEMS = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="3" stroke="currentColor" strokeWidth="2"/>
        <rect x="13" y="3" width="8" height="8" rx="3" stroke="currentColor" strokeWidth="2"/>
        <rect x="3" y="13" width="8" height="8" rx="3" stroke="currentColor" strokeWidth="2"/>
        <rect x="13" y="13" width="8" height="8" rx="3" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    to: '/appointments/book',
    label: 'Book Appointment',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="16" rx="4" stroke="currentColor" strokeWidth="2"/>
        <path d="M3 10h18" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 2v4M16 2v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M11 14h2v2h-2v-2z" fill="currentColor"/>
      </svg>
    ),
  },
  {
    to: '/medicines',
    label: 'Medicines',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="7" y="3" width="10" height="13" rx="5" stroke="currentColor" strokeWidth="2"/>
        <path d="M7 9h10" stroke="currentColor" strokeWidth="2"/>
        <path d="M3 20h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 16v4M16 16v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    to: '/doctors',
    label: 'Doctor Directory',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="5" stroke="currentColor" strokeWidth="2"/>
        <path d="M3 21c0-5 4-8 9-8s9 3 9 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export function Sidebar() {
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside
      className="fixed left-0 top-0 h-screen w-[280px] flex flex-col z-40 bg-[#060E0B] border-r border-[rgba(255,255,255,0.06)]"
    >
      {/* Brand */}
      <div className="px-8 pt-8 pb-8">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{
              background: 'rgba(46, 204, 155, 0.2)',
              color: '#2ECC9B',
              boxShadow: '0 0 20px rgba(46, 204, 155, 0.3)',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <span
              className="text-2xl font-serif-display font-medium tracking-tight block leading-tight text-[#F0EDE6]"
            >
              CareSync
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-3" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/dashboard'}>
            {({ isActive }) => (
              <motion.div
                whileHover={{ scale: 1.01, backgroundColor: isActive ? 'rgba(46, 204, 155, 0.16)' : 'rgba(255, 255, 255, 0.04)' }}
                className={`
                  relative flex items-center gap-4 px-6 py-4 rounded-2xl
                  text-[15px] transition-all duration-200 cursor-pointer overflow-hidden
                  ${isActive
                    ? 'bg-[rgba(46,204,155,0.12)] text-[#F0EDE6] font-semibold border-l-4 border-[#2ECC9B]'
                    : 'text-[#8A857D] hover:text-[#F0EDE6]'}
                `}
              >
                <span className={`z-10 ${isActive ? 'text-[#2ECC9B]' : ''}`}>{item.icon}</span>
                <span className="z-10 tracking-tight font-medium">{item.label}</span>
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User & Logout */}
      <div className="p-4 mt-auto">
        {user && (
          <div className="mb-4 px-6 py-4 rounded-2xl glass-card flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0"
              style={{ background: 'rgba(46, 204, 155, 0.2)', color: '#F0EDE6', border: '1px solid rgba(46, 204, 155, 0.3)' }}
            >
              {user.name ? user.name[0].toUpperCase() : 'P'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-base font-semibold text-[#F0EDE6] truncate">{user.name}</p>
              <p className="text-xs text-[#8A857D] uppercase tracking-wider font-semibold">Patient</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="
            w-full flex items-center gap-4 px-6 py-4 rounded-2xl
            text-[15px] font-medium text-[#8A857D] hover:text-[#E8846B] hover:bg-[rgba(232,132,107,0.12)]
            transition-colors duration-200 cursor-pointer
          "
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}
