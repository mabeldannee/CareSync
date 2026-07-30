import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/useAuthStore';

const NAV_ITEMS = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1" y="1" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="10" y="1" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="1" y="10" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="10" y="10" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    to: '/appointments/book',
    label: 'Book Appointment',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1" y="3" width="16" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M1 7h16" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M5 1v4M13 1v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M9 10v3M7.5 11.5h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    to: '/medicines',
    label: 'Medicines',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="5.5" y="1" width="7" height="10" rx="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M5.5 6h7" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 15h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M6 12v3M12 12v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    to: '/doctors',
    label: 'Doctors',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="6" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M2 17c0-4 3-6 7-6s7 2 7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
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
      className="fixed left-0 top-0 h-screen w-[220px] flex flex-col z-40"
      style={{
        background: 'rgba(15,30,28,0.95)',
        borderRight: '1px solid rgba(251,249,246,0.06)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Brand */}
      <div className="px-6 pt-7 pb-6">
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #3E8E7E 0%, #52A896 100%)',
              boxShadow: '0 0 12px rgba(62,142,126,0.4)',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1v10M1 6h10" stroke="#FBF9F6" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <span
            className="text-[17px] tracking-tight text-[#FBF9F6]"
            style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
          >
            CareSync
          </span>
        </div>
        <p className="text-[11px] text-[#8B8680] mt-1 pl-[36px] tracking-wide">
          Your health, synchronized
        </p>
      </div>

      {/* Patient greeting */}
      {user && (
        <div
          className="mx-4 mb-5 px-4 py-3 rounded-[14px]"
          style={{ background: 'rgba(62,142,126,0.08)', border: '1px solid rgba(62,142,126,0.15)' }}
        >
          <p className="text-[10px] text-[#52A896] uppercase tracking-wider font-medium mb-0.5">Patient</p>
          <p className="text-sm text-[#FBF9F6] font-medium truncate">{user.name}</p>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/dashboard'}>
            {({ isActive }) => (
              <motion.div
                whileHover={{ x: 2 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-[12px]
                  text-sm transition-all duration-200 cursor-pointer
                  ${isActive
                    ? 'bg-[rgba(62,142,126,0.18)] text-[#52A896]'
                    : 'text-[#8B8680] hover:text-[#EDE9E3] hover:bg-[rgba(251,249,246,0.04)]'}
                `}
              >
                <span className={isActive ? 'text-[#52A896]' : 'text-current'}>{item.icon}</span>
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="ml-auto w-1 h-4 rounded-full"
                    style={{ background: '#3E8E7E' }}
                  />
                )}
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-6">
        <button
          onClick={handleLogout}
          className="
            w-full flex items-center gap-3 px-3 py-2.5 rounded-[12px]
            text-sm text-[#8B8680] hover:text-[#E8846B] hover:bg-[rgba(232,132,107,0.06)]
            transition-all duration-200 cursor-pointer
          "
          aria-label="Log out"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M7 2H3a1 1 0 00-1 1v12a1 1 0 001 1h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M12 5l4 4-4 4M16 9H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}
