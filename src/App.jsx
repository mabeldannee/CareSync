import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion';

// Layout & UI
import { Sidebar } from '@/components/layout/Sidebar';
import { ToastContainer } from '@/components/ui/Toast';

// Pages
import LoginPage from '@/pages/LoginPage';
import DashboardPage from '@/pages/DashboardPage';
import BookAppointmentPage from '@/pages/BookAppointmentPage';
import MedicineRemindersPage from '@/pages/MedicineRemindersPage';
import DoctorDirectoryPage from '@/pages/DoctorDirectoryPage';

// Store
import { useAuthStore } from '@/store/useAuthStore';

// ─── AMBIENT GLOW CURSOR (SPRING PHYSICS) ──────────────────────
function AmbientGlowCursor() {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const springConfig = { type: "spring", stiffness: 200, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Disable if prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 w-[180px] h-[180px] rounded-full blur-[90px] opacity-35 mix-blend-screen hidden lg:block"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
        background: 'radial-gradient(circle, rgba(46,204,155,0.85) 0%, rgba(30,142,110,0.3) 60%, transparent 100%)',
      }}
    />
  );
}

// ─── PROTECTED LAYOUT ──────────────────────────────────────────
function ProtectedLayout() {
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen relative overflow-hidden bg-[#060E0B] text-[#F0EDE6]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen relative z-10 min-w-0" style={{ marginLeft: 280 }}>
        {/* Animated Page Transitions */}
        <AnimatedOutlet />
      </div>
    </div>
  );
}

// ─── PAGE TRANSITIONS ──────────────────────────────────────────
function AnimatedOutlet() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 flex flex-col min-h-0"
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  );
}

// ─── APP ROOT ──────────────────────────────────────────────────
export default function App() {
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);

  return (
    <>
      <AmbientGlowCursor />
      <ToastContainer />
      <BrowserRouter>
        <Routes>
          <Route 
            path="/login" 
            element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <LoginPage />} 
          />
          
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/appointments/book" element={<BookAppointmentPage />} />
            <Route path="/medicines" element={<MedicineRemindersPage />} />
            <Route path="/doctors" element={<DoctorDirectoryPage />} />
          </Route>

          <Route path="*" element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
