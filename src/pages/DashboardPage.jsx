import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TopBar } from '@/components/layout/TopBar';
import { Button } from '@/components/ui/Button';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { SkeletonRow } from '@/components/ui/SkeletonCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { HealthOrb } from '@/components/orb/HealthOrb';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { useAppointmentStore } from '@/store/useAppointmentStore';
import { useMedicineStore } from '@/store/useMedicineStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';
import { getAppointments } from '@/api/appointments';
import { getMedicines } from '@/api/medicines';

// ─── Dark Glass Appointment Card ──────────────────────────────
function AppointmentCard({ appt }) {
  const dateObj = new Date(appt.Date);
  const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
  const dayNum = dateObj.toLocaleDateString('en-US', { day: 'numeric' });
  const month = dateObj.toLocaleDateString('en-US', { month: 'short' });

  const doctorInitials = appt.DoctorName
    ? appt.DoctorName.split(' ').filter((w) => w !== 'Dr.').map((w) => w[0]).join('').slice(0, 2)
    : 'DR';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      className="glass-card flex-shrink-0 p-8 flex flex-col items-center justify-center text-center"
      style={{ width: 400, minHeight: 256 }}
    >
      <div className="w-full flex flex-col items-center justify-center">
        {/* Top bar with Date Badge & Status */}
        <div className="flex flex-col items-center justify-center gap-4 mb-6 w-full">
          <StatusBadge status={appt.Status} />
          <div className="flex flex-col items-center gap-3 mt-2">
            <div
              className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center text-center flex-shrink-0 bg-[rgba(46,204,155,0.1)] border border-[rgba(46,204,155,0.2)] shadow-[0_0_12px_rgba(46,204,155,0.1)]"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest leading-none text-[#2ECC9B]">
                {month}
              </span>
              <span className="text-xl font-display font-bold leading-none mt-1 text-[#F0EDE6] font-mono">
                {dayNum}
              </span>
            </div>
            <div className="text-center">
              <p className="text-base font-semibold text-[#F0EDE6]">{dayName}</p>
              <p className="text-sm text-[#8A857D] font-medium mt-0.5">{appt.Time}</p>
            </div>
          </div>
        </div>

        {/* Doctor Info */}
        <div className="flex flex-col items-center gap-4 mb-6 w-full">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, rgba(46,204,155,0.2), rgba(46,204,155,0.05))',
              color: '#2ECC9B',
              border: '1px solid rgba(46,204,155,0.2)',
            }}
          >
            {doctorInitials}
          </div>
          <div className="min-w-0 flex-1 text-center">
            <h4 className="text-base font-semibold truncate leading-tight text-[#F0EDE6]">
              {appt.DoctorName}
            </h4>
            <p className="text-sm text-[#8A857D] mt-1 truncate font-medium">{appt.Specialization}</p>
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="pt-6 mt-auto border-t border-[rgba(255,255,255,0.06)] flex flex-col items-center justify-center gap-3 w-full">
        <span className="text-sm text-[#8A857D] flex items-center justify-center gap-2 font-medium">
          <span className="w-2 h-2 rounded-full bg-[#2ECC9B]" />
          Confirmed Visit
        </span>
        <span className="text-sm font-semibold text-[#2ECC9B] cursor-pointer hover:text-[#1E8E6E] transition-colors">View details</span>
      </div>
    </motion.div>
  );
}

// ─── Dark Glass Medicine Card with Spring Checkmark ───────────
function MedicineCard({ med }) {
  const toggleTaken = useMedicineStore((s) => s.toggleTaken);
  const isTaken = useMedicineStore((s) => s.isTaken(med.id));
  const addToast = useToastStore((s) => s.addToast);

  const handleToggle = () => {
    toggleTaken(med.id);
    if (!isTaken) {
      addToast(`${med.MedicineName} marked as taken`);
    }
  };

  const timeLabel = () => {
    if (!med.Time) return 'Anytime';
    const h = parseInt(med.Time.split(':')[0]);
    if (h < 12) return 'Morning';
    if (h < 17) return 'Afternoon';
    if (h < 21) return 'Evening';
    return 'Night';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      className="glass-card flex-shrink-0 p-8 flex flex-col items-center justify-between text-center transition-all duration-300"
      style={{
        width: 400,
        minHeight: 256,
        opacity: isTaken ? 0.65 : 1,
        borderColor: isTaken ? 'rgba(46,204,155,0.2)' : 'rgba(255,255,255,0.06)',
        background: isTaken ? 'rgba(46,204,155,0.05)' : 'rgba(14,34,26,0.55)',
      }}
    >
      <div className="w-full flex flex-col items-center justify-center">
        <div className="flex flex-col items-center justify-center gap-3 mb-6 w-full">
          <Badge variant="primary">{timeLabel()}</Badge>
          <span className="text-sm font-semibold text-[#8A857D] text-center">
            {med.Time}
          </span>
        </div>

        <h4
          className="text-lg font-semibold leading-snug mb-2 text-center transition-all duration-200"
          style={{
            textDecoration: isTaken ? 'line-through' : 'none',
            color: isTaken ? '#2ECC9B' : '#F0EDE6',
          }}
        >
          {med.MedicineName}
        </h4>
        <p className="text-sm font-medium text-[#8A857D] text-center">
          {med.Dosage}
        </p>
      </div>

      {/* Action Button with Spring Checkmark */}
      <button
        onClick={handleToggle}
        className="w-full mt-8 py-4 px-6 rounded-full flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer font-semibold text-sm"
        style={{
          background: isTaken ? '#2ECC9B' : 'rgba(255,255,255,0.04)',
          color: isTaken ? '#060E0B' : '#F0EDE6',
          border: isTaken ? 'none' : '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <motion.div
          animate={isTaken ? { scale: [0.6, 1.25, 1], rotate: [0, 15, 0] } : { scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 bg-[#060E0B]"
          style={{
            display: isTaken ? 'flex' : 'none',
          }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 5l2 2 4-4" stroke="#2ECC9B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
        {isTaken ? 'Completed' : 'Mark as taken'}
      </button>
    </motion.div>
  );
}

// ─── Luxury Hero Welcome Card with 3D Orb Backdrop ────────────
function WelcomeHero({ userName, nextAppointment, totalMeds, takenCount, onBook, onAddMed }) {
  return (
    <div
      className="p-10 sm:p-14 relative overflow-hidden mb-16 rounded-[24px] glass-card border border-[rgba(255,255,255,0.08)] shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center text-center"
      style={{
        background: 'radial-gradient(ellipse 90% 90% at 70% 30%, rgba(46,204,155,0.15) 0%, rgba(10,26,20,0.95) 100%)',
      }}
    >
      <div className="grain-overlay" aria-hidden="true" />

      {/* Ambient 3D Orb in background */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] pointer-events-none opacity-40 hidden sm:block">
        <HealthOrb className="w-full h-full" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center gap-8 w-full">
        <div className="max-w-2xl flex flex-col items-center justify-center">
          <h2 className="text-4xl sm:text-5xl font-display font-light tracking-tight mb-6 text-[#F0EDE6] text-center">
            Hello, <span className="italic font-normal text-[#2ECC9B]">{userName}</span>
          </h2>
          <p className="text-base font-normal text-[#8A857D] leading-relaxed max-w-xl text-center">
            You have {nextAppointment ? 1 : 0} upcoming visit and {totalMeds - takenCount} pending medicine reminders scheduled for today.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 flex-shrink-0 z-10 w-full">
          <Button variant="primary" onClick={onBook} size="lg">
            Book Appointment
          </Button>
          <Button variant="ghost" onClick={onAddMed} size="lg">
            Add Medicine
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Stat Metrics with Count-Up ───────────────────────────────
function StatsMetrics({ appointments, medicines, takenToday }) {
  const upcomingCount = appointments.filter((a) => a.Status === 'Upcoming').length;
  const totalMeds = medicines.length;
  const takenCount = takenToday.size;
  const adherenceRate = totalMeds > 0 ? Math.round((takenCount / totalMeds) * 100) : 100;

  const stats = [
    {
      title: 'Upcoming Consultations',
      value: upcomingCount,
      subtext: 'Scheduled with specialists',
      accent: '#2ECC9B',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="18" height="16" rx="4" stroke="currentColor" strokeWidth="2.2" />
          <path d="M3 10h18" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      ),
    },
    {
      title: 'Daily Prescriptions',
      value: totalMeds,
      subtext: `${takenCount} completed today`,
      accent: '#E8846B',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect x="7" y="3" width="10" height="13" rx="5" stroke="currentColor" strokeWidth="2.2" />
          <path d="M7 9h10" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      ),
    },
    {
      title: 'Adherence Score',
      value: `${adherenceRate}%`,
      subtext: 'On-time medicine index',
      accent: '#D4A96A',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.2" />
          <path d="M8 12l3 3 5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
      {stats.map((s, i) => (
        <motion.div
          key={s.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1, type: 'spring' }}
          whileHover={{ scale: 1.02, y: -4 }}
          className="glass-card p-10 flex flex-col items-center justify-center text-center"
        >
          <div className="flex items-center justify-center mb-8 w-full">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{
                background: `${s.accent}15`,
                color: s.accent,
                border: `1px solid ${s.accent}30`,
                boxShadow: `0 0 20px ${s.accent}20`,
              }}
            >
              {s.icon}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center w-full">
            <span className="text-4xl sm:text-5xl font-display font-light leading-tight block mb-2 text-[#F0EDE6] font-mono text-center">
              <AnimatedCounter value={s.value} />
            </span>
            <p className="text-xs font-bold uppercase tracking-widest text-[#8A857D] mt-2 mb-1 text-center">{s.title}</p>
            <p className="text-sm font-medium text-[#5A554F] text-center">{s.subtext}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Section Header ───────────────────────────────────────────
function SectionHeader({ title, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 mb-8 px-2 w-full text-center">
      <h3 className="text-2xl font-display font-medium text-[#F0EDE6] tracking-tight text-center">
        {title}
      </h3>

      {actionLabel && (
        <button
          onClick={onAction}
          className="text-sm font-semibold text-[#2ECC9B] hover:text-[#1E8E6E] transition-colors cursor-pointer flex items-center justify-center gap-2 group mx-auto"
        >
          <span>{actionLabel}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transform transition-transform group-hover:translate-x-1">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </div>
  );
}

// ─── Dashboard Page Component ─────────────────────────────────
export default function DashboardPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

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

  const upcomingAppts = appointments.filter((a) => a.Status === 'Upcoming');
  const todayMeds = medicines;
  const userName = user?.name?.split(' ')[0] || 'Patient';

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#060E0B]">
      <TopBar
        title="Dashboard"
      />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[1400px] w-full mx-auto px-8 sm:px-12 py-10">
          {/* Welcome Banner with 3D Orb Backdrop */}
          <WelcomeHero
            userName={userName}
            nextAppointment={upcomingAppts[0]}
            totalMeds={todayMeds.length}
            takenCount={takenToday.size}
            onBook={() => navigate('/appointments/book')}
            onAddMed={() => navigate('/medicines')}
          />

          {/* Stats Bar */}
          <StatsMetrics
            appointments={appointments}
            medicines={medicines}
            takenToday={takenToday}
          />

          {/* Upcoming Appointments Section */}
          <section className="mb-14">
            <SectionHeader
              title="Upcoming Appointments"
              actionLabel="View all"
              onAction={() => navigate('/appointments/book')}
            />

            {apptLoading ? (
              <SkeletonRow count={3} />
            ) : upcomingAppts.length === 0 ? (
              <EmptyState
                type="appointments"
                title="No appointments scheduled"
                message="You have no upcoming consultations. Select a specialist from our directory to book a visit."
                action={
                  <Button variant="subtle" size="md" onClick={() => navigate('/appointments/book')}>
                    Book an appointment
                  </Button>
                }
              />
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-6 pb-4">
                {upcomingAppts.map((appt) => (
                  <AppointmentCard key={appt.id} appt={appt} />
                ))}
              </div>
            )}
          </section>

          {/* Today's Medicines Section */}
          <section className="mb-12">
            <SectionHeader
              title="Today's Prescriptions"
              actionLabel="Manage"
              onAction={() => navigate('/medicines')}
            />

            {medLoading ? (
              <SkeletonRow count={3} />
            ) : todayMeds.length === 0 ? (
              <EmptyState
                type="medicines"
                title="No medicines scheduled"
                message="Add your daily prescriptions to receive timely reminders."
                action={
                  <Button variant="subtle" size="md" onClick={() => navigate('/medicines')}>
                    Add medicine
                  </Button>
                }
              />
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-6 pb-4">
                {todayMeds.map((med) => (
                  <MedicineCard key={med.id} med={med} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}