import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/useAuthStore';

const NAV_ITEMS = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="2" width="7" height="7" rx="2.5" stroke="currentColor" strokeWidth="1.6"/>
        <rect x="11" y="2" width="7" height="7" rx="2.5" stroke="currentColor" strokeWidth="1.6"/>
        <rect x="2" y="11" width="7" height="7" rx="2.5" stroke="currentColor" strokeWidth="1.6"/>
        <rect x="11" y="11" width="7" height="7" rx="2.5" stroke="currentColor" strokeWidth="1.6"/>
      </svg>
    ),
  },
  {
    to: '/appointments/book',
    label: 'Book Appointment',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="3.5" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M2 8h16" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M6 1.5v4M14 1.5v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M10 11.5v3M8.5 13h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    to: '/medicines',
    label: 'Medicines',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="6.5" y="1.5" width="7" height="11" rx="3.5" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M6.5 7h7" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M3.5 16.5h13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M7 13.5v3M13 13.5v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    to: '/doctors',
    label: 'Doctor Directory',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="6.5" r="4" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M3 18.5c0-4.5 3.5-7 7-7s7 2.5 7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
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
      className="fixed left-0 top-0 h-screen w-[260px] flex flex-col z-40"
      style={{
        background: 'rgba(10, 22, 20, 0.95)',
        borderRight: '1px solid rgba(251,249,246,0.06)',
        backdropFilter: 'blur(28px)',
      }}
    >
      {/* Brand */}
      <div className="px-7 pt-8 pb-7">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #3E8E7E 0%, #52A896 100%)',
              boxShadow: '0 0 20px rgba(62,142,126,0.4)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
              <path d="M6 1v10M1 6h10" stroke="#FBF9F6" strokeWidth="2.2" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <span
              className="text-xl tracking-tight text-[#FBF9F6] block leading-tight"
              style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
            >
              CareSync
            </span>
            <span className="text-[10px] text-[#52A896] uppercase tracking-[0.18em] font-semibold">
              Boutique Health
            </span>
          </div>
        </div>
      </div>

      {/* Patient Profile Card */}
      {user && (
        <div className="px-5 mb-6">
          <div
            className="px-4 py-3.5 rounded-[16px] flex items-center gap-3"
            style={{
              background: 'rgba(62,142,126,0.08)',
              border: '1px solid rgba(62,142,126,0.16)',
            }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-[#FBF9F6] flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #3E8E7E, #2A665A)' }}
            >
              {user.name ? user.name[0].toUpperCase() : 'P'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] text-[#52A896] uppercase tracking-wider font-semibold">Patient</p>
              <p className="text-sm text-[#FBF9F6] font-medium truncate leading-snug">{user.name}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-1.5" aria-label="Main navigation">
        <p className="px-3 pb-2 text-[10px] text-[#8B8680] uppercase tracking-[0.2em] font-semibold">
          Menu
        </p>
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/dashboard'}>
            {({ isActive }) => (
              <motion.div
                whileHover={{ x: 3 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className={`
                  flex items-center gap-3.5 px-3.5 py-3 rounded-[14px]
                  text-sm transition-all duration-200 cursor-pointer
                  ${isActive
                    ? 'bg-[rgba(62,142,126,0.18)] text-[#52A896] font-medium shadow-[inset_0_1px_0_rgba(251,249,246,0.05)]'
                    : 'text-[#8B8680] hover:text-[#EDE9E3] hover:bg-[rgba(251,249,246,0.04)]'}
                `}
              >
                <span className={isActive ? 'text-[#52A896]' : 'text-[#8B8680]'}>{item.icon}</span>
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="ml-auto w-1.5 h-4 rounded-full"
                    style={{ background: '#3E8E7E', boxShadow: '0 0 10px rgba(62,142,126,0.8)' }}
                  />
                )}
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout button */}
      <div className="px-4 pb-7">
        <button
          onClick={handleLogout}
          className="
            w-full flex items-center gap-3 px-3.5 py-3 rounded-[14px]
            text-sm text-[#8B8680] hover:text-[#E8846B] hover:bg-[rgba(232,132,107,0.08)]
            border border-transparent hover:border-[rgba(232,132,107,0.2)]
            transition-all duration-200 cursor-pointer font-medium
          "
          aria-label="Log out"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M7 2H3a1 1 0 00-1 1v12a1 1 0 001 1h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            <path d="M12 5l4 4-4 4M16 9H7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}
