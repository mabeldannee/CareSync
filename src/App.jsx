import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/useAuthStore';
import { Sidebar } from '@/components/layout/Sidebar';
import LoginPage              from '@/pages/LoginPage';
import DashboardPage          from '@/pages/DashboardPage';
import BookAppointmentPage    from '@/pages/BookAppointmentPage';
import MedicineRemindersPage  from '@/pages/MedicineRemindersPage';
import DoctorDirectoryPage    from '@/pages/DoctorDirectoryPage';

// ─── Protected route wrapper ──────────────────────────────────
function ProtectedLayout() {
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  if (!isLoggedIn) return <Navigate to="/login" replace />;

  return (
    <div className="flex min-h-screen relative overflow-hidden" style={{ background: '#0A1614' }}>
      {/* Ambient background lighting & grain texture overlay */}
      <div className="ambient-bg" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />

      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-h-screen relative z-10" style={{ marginLeft: 260 }}>
        <Outlet />
      </div>
    </div>
  );
}

// ─── Page transition wrapper ──────────────────────────────────
function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col flex-1"
    >
      {children}
    </motion.div>
  );
}

// ─── App ──────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          {/* Public */}
          <Route path="/login" element={<PageWrapper><LoginPage /></PageWrapper>} />

          {/* Protected */}
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard"          element={<PageWrapper><DashboardPage /></PageWrapper>} />
            <Route path="/appointments/book"  element={<PageWrapper><BookAppointmentPage /></PageWrapper>} />
            <Route path="/medicines"          element={<PageWrapper><MedicineRemindersPage /></PageWrapper>} />
            <Route path="/doctors"            element={<PageWrapper><DoctorDirectoryPage /></PageWrapper>} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}
