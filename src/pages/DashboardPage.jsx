import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TopBar } from '@/components/layout/TopBar';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { SkeletonRow } from '@/components/ui/SkeletonCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAppointmentStore } from '@/store/useAppointmentStore';
import { useMedicineStore } from '@/store/useMedicineStore';
import { useAuthStore } from '@/store/useAuthStore';
import { getAppointments } from '@/api/appointments';
import { getMedicines } from '@/api/medicines';

// ─── Appointment card ─────────────────────────────────────────
function AppointmentCard({ appt }) {
  const dateObj = new Date(appt.Date);
  const day   = dateObj.toLocaleDateString('en-US', { day: 'numeric' });
  const month = dateObj.toLocaleDateString('en-US', { month: 'short' });

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="glass-card flex-shrink-0 p-5 flex flex-col gap-3"
      style={{ width: 260, minHeight: 148 }}
    >
      <div className="flex items-start justify-between">
        <div
          className="w-11 h-11 rounded-[12px] flex flex-col items-center justify-center text-center flex-shrink-0"
          style={{ background: 'rgba(62,142,126,0.12)', border: '1px solid rgba(62,142,126,0.2)' }}
        >
          <span className="text-[10px] text-[#52A896] font-semibold uppercase tracking-wide leading-none">{month}</span>
          <span className="text-lg font-semibold text-[#FBF9F6] leading-tight">{day}</span>
        </div>
        <StatusBadge status={appt.Status} />
      </div>

      <div>
        <p className="text-[15px] text-[#EDE9E3] font-medium leading-snug">{appt.DoctorName}</p>
        <p className="text-xs text-[#8B8680] mt-0.5">{appt.Specialization}</p>
      </div>

      <div className="flex items-center gap-1.5 mt-auto">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <circle cx="6" cy="6" r="5" stroke="#8B8680" strokeWidth="1.2"/>
          <path d="M6 3.5v3l2 1.5" stroke="#8B8680" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
        <span className="text-xs text-[#8B8680]">{appt.Time}</span>
      </div>
    </motion.div>
  );
}

// ─── Medicine card ────────────────────────────────────────────
function MedicineCard({ med }) {
  const toggleTaken  = useMedicineStore((s) => s.toggleTaken);
  const isTaken      = useMedicineStore((s) => s.isTaken(med.id));

  const timeLabel = () => {
    const h = parseInt(med.Time.split(':')[0]);
    if (h < 12)  return 'Morning';
    if (h < 17)  return 'Afternoon';
    if (h < 21)  return 'Evening';
    return 'Night';
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="glass-card flex-shrink-0 p-5 flex flex-col gap-3"
      style={{ width: 220, minHeight: 140, opacity: isTaken ? 0.65 : 1 }}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p
            className="text-[15px] text-[#EDE9E3] font-medium leading-snug"
            style={{ textDecoration: isTaken ? 'line-through' : 'none', color: isTaken ? '#8B8680' : '#EDE9E3' }}
          >
            {med.MedicineName}
          </p>
          <p className="text-xs text-[#8B8680] mt-0.5">{med.Dosage}</p>
        </div>
        <Badge variant="coral">{timeLabel()}</Badge>
      </div>

      <p className="text-xs text-[#8B8680]">{med.Time}</p>

      {/* Spring-physics checkmark toggle */}
      <motion.button
        onClick={() => toggleTaken(med.id)}
        whileTap={{ scale: 0.88 }}
        transition={{ type: 'spring', stiffness: 500, damping: 20 }}
        className="mt-auto flex items-center gap-2 cursor-pointer w-fit"
        aria-label={isTaken ? 'Mark as not taken' : 'Mark as taken'}
        aria-pressed={isTaken}
      >
        <motion.div
          animate={isTaken
            ? { backgroundColor: '#3E8E7E', borderColor: '#3E8E7E', scale: 1 }
            : { backgroundColor: 'transparent', borderColor: 'rgba(251,249,246,0.2)', scale: 1 }}
          whileTap={{ scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
          className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
        >
          <AnimatePresence>
            {isTaken && (
              <motion.svg
                key="check"
                initial={{ opacity: 0, scale: 0, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ type: 'spring', stiffness: 600, damping: 18 }}
                width="10" height="10" viewBox="0 0 10 10" fill="none"
              >
                <path d="M2 5l2 2 4-4" stroke="#FBF9F6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.div>
        <span className="text-xs text-[#8B8680] select-none">
          {isTaken ? 'Taken ✓' : 'Mark as taken'}
        </span>
      </motion.button>
    </motion.div>
  );
}

// ─── Section header ───────────────────────────────────────────
function SectionHeader({ title, subtitle, actionLabel, onAction }) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        <h2
          className="text-xl text-[#EDE9E3]"
          style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
        >
          {title}
        </h2>
        {subtitle && <p className="text-xs text-[#8B8680] mt-0.5">{subtitle}</p>}
      </div>
      {actionLabel && (
        <button
          onClick={onAction}
          className="text-xs text-[#52A896] hover:text-[#3E8E7E] transition-colors cursor-pointer"
        >
          {actionLabel} →
        </button>
      )}
    </div>
  );
}

// ─── Stats bar ────────────────────────────────────────────────
function StatsBar({ appointments, medicines, takenToday }) {
  const upcoming  = appointments.filter((a) => a.Status === 'Upcoming').length;
  const totalMeds = medicines.length;
  const taken     = takenToday.size;

  const stats = [
    { label: 'Upcoming', value: upcoming,  accent: '#52A896' },
    { label: 'Medicines', value: totalMeds, accent: '#E8846B' },
    { label: 'Taken today', value: `${taken}/${totalMeds}`, accent: '#D4A96A' },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      {stats.map((s) => (
        <div
          key={s.label}
          className="glass-card px-5 py-4 flex flex-col gap-1"
        >
          <span className="text-2xl font-semibold" style={{ color: s.accent, fontFamily: 'Fraunces, serif' }}>
            {s.value}
          </span>
          <span className="text-xs text-[#8B8680]">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────
export default function DashboardPage() {
  const navigate = useNavigate();
  const user     = useAuthStore((s) => s.user);

  const { appointments, isLoading: apptLoading, setAppointments, setLoading: setApptLoading } =
    useAppointmentStore();
  const { medicines, takenToday, isLoading: medLoading, setMedicines, setLoading: setMedLoading } =
    useMedicineStore();

  useEffect(() => {
    setApptLoading(true);
    getAppointments()
      .then(setAppointments)
      .finally(() => setApptLoading(false));

    setMedLoading(true);
    getMedicines()
      .then(setMedicines)
      .finally(() => setMedLoading(false));
  }, []);

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const today = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const upcomingAppts = appointments.filter((a) => a.Status === 'Upcoming');
  const todayMeds     = medicines;

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <TopBar
        title={`${greeting}, ${user?.name?.split(' ')[0] || 'there'} 👋`}
        subtitle={today}
      />

      <main className="flex-1 overflow-y-auto px-8 py-6">
        {/* Stats bar */}
        <StatsBar appointments={appointments} medicines={medicines} takenToday={takenToday} />

        {/* Upcoming Appointments */}
        <section className="mb-10" aria-labelledby="appointments-heading">
          <SectionHeader
            title="Upcoming Appointments"
            subtitle={`${upcomingAppts.length} scheduled`}
            actionLabel="Book new"
            onAction={() => navigate('/appointments/book')}
          />
          {apptLoading ? (
            <SkeletonRow count={3} />
          ) : upcomingAppts.length === 0 ? (
            <EmptyState
              type="appointments"
              title="No upcoming appointments"
              message="You're all clear. Schedule a visit when you're ready."
              action={
                <Button variant="subtle" size="sm" onClick={() => navigate('/appointments/book')}>
                  Book an appointment
                </Button>
              }
            />
          ) : (
            <div className="scroll-row pb-2">
              {upcomingAppts.map((appt) => (
                <AppointmentCard key={appt.id} appt={appt} />
              ))}
            </div>
          )}
        </section>

        {/* Today's Medicines */}
        <section aria-labelledby="medicines-heading">
          <SectionHeader
            title="Today's Medicines"
            subtitle={`${takenToday.size} of ${todayMeds.length} taken`}
            actionLabel="Manage all"
            onAction={() => navigate('/medicines')}
          />
          {medLoading ? (
            <SkeletonRow count={3} />
          ) : todayMeds.length === 0 ? (
            <EmptyState
              type="medicines"
              title="No medicines scheduled"
              message="Add your prescriptions and we'll remind you at the right time."
              action={
                <Button variant="subtle" size="sm" onClick={() => navigate('/medicines')}>
                  Add medicine
                </Button>
              }
            />
          ) : (
            <div className="scroll-row pb-2">
              {todayMeds.map((med) => (
                <MedicineCard key={med.id} med={med} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
