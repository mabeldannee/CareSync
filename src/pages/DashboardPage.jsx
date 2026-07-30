import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TopBar } from '@/components/layout/TopBar';
import { Button } from '@/components/ui/Button';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { SkeletonRow } from '@/components/ui/SkeletonCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAppointmentStore } from '@/store/useAppointmentStore';
import { useMedicineStore } from '@/store/useMedicineStore';
import { useAuthStore } from '@/store/useAuthStore';
import { getAppointments } from '@/api/appointments';
import { getMedicines } from '@/api/medicines';

// ─── Executive Appointment Card ───────────────────────────────
function AppointmentCard({ appt }) {
  const dateObj = new Date(appt.Date);
  const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
  const dayNum  = dateObj.toLocaleDateString('en-US', { day: 'numeric' });
  const month   = dateObj.toLocaleDateString('en-US', { month: 'short' });

  const doctorInitials = appt.DoctorName
    ? appt.DoctorName.split(' ').filter((w) => w !== 'Dr.').map((w) => w[0]).join('').slice(0, 2)
    : 'DR';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: '0 24px 48px rgba(0,0,0,0.45)' }}
      transition={{ type: 'spring', stiffness: 350, damping: 24 }}
      className="glass-card flex-shrink-0 p-7 flex flex-col justify-between"
      style={{ width: 340, minHeight: 210, background: 'rgba(23,42,38,0.75)' }}
    >
      <div>
        {/* Top bar with Date Badge & Status */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div
              className="px-3.5 py-2 rounded-2xl flex flex-col items-center justify-center text-center flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(62,142,126,0.18), rgba(62,142,126,0.06))',
                border: '1px solid rgba(62,142,126,0.25)',
              }}
            >
              <span className="text-[10px] text-[#52A896] font-bold uppercase tracking-wider leading-none">
                {month}
              </span>
              <span className="text-xl font-bold text-[#FBF9F6] leading-none mt-1">
                {dayNum}
              </span>
            </div>
            <div>
              <p className="text-xs text-[#8B8680] font-medium">{dayName}</p>
              <p className="text-xs text-[#EDE9E3] font-semibold">{appt.Time}</p>
            </div>
          </div>

          <StatusBadge status={appt.Status} />
        </div>

        {/* Doctor Info */}
        <div className="flex items-center gap-3.5 mb-4">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #3E8E7E 0%, #2A665A 100%)',
              color: '#FBF9F6',
              boxShadow: '0 0 16px rgba(62,142,126,0.25)',
            }}
          >
            {doctorInitials}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-[16px] text-[#FBF9F6] font-medium truncate leading-tight">
              {appt.DoctorName}
            </h4>
            <p className="text-xs text-[#8B8680] mt-1 truncate">{appt.Specialization}</p>
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="pt-4 border-t border-[rgba(251,249,246,0.06)] flex items-center justify-between">
        <span className="text-xs text-[#8B8680] flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#3E8E7E] animate-pulse" />
          Confirmed Consultation
        </span>
        <span className="text-xs text-[#52A896] font-medium group-hover:underline">Details →</span>
      </div>
    </motion.div>
  );
}

// ─── Executive Medicine Card ──────────────────────────────────
function MedicineCard({ med }) {
  const toggleTaken = useMedicineStore((s) => s.toggleTaken);
  const isTaken     = useMedicineStore((s) => s.isTaken(med.id));

  const timeLabel = () => {
    const h = parseInt(med.Time.split(':')[0]);
    if (h < 12)  return 'Morning';
    if (h < 17)  return 'Afternoon';
    if (h < 21)  return 'Evening';
    return 'Night';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: '0 24px 48px rgba(0,0,0,0.45)' }}
      transition={{ type: 'spring', stiffness: 350, damping: 24 }}
      className="glass-card flex-shrink-0 p-7 flex flex-col justify-between transition-all duration-300"
      style={{
        width: 300,
        minHeight: 210,
        background: isTaken ? 'rgba(15,28,26,0.5)' : 'rgba(23,42,38,0.75)',
        borderColor: isTaken ? 'rgba(62,142,126,0.2)' : 'rgba(251,249,246,0.07)',
      }}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <Badge variant="coral">{timeLabel()}</Badge>
          <span className="text-xs text-[#8B8680] font-mono">{med.Time}</span>
        </div>

        <h4
          className="text-lg text-[#FBF9F6] font-medium leading-snug mb-1 transition-all duration-200"
          style={{
            textDecoration: isTaken ? 'line-through' : 'none',
            color: isTaken ? '#8B8680' : '#FBF9F6',
          }}
        >
          {med.MedicineName}
        </h4>
        <p className="text-xs text-[#8B8680]">{med.Dosage}</p>
      </div>

      {/* Spring checkmark button */}
      <motion.button
        onClick={() => toggleTaken(med.id)}
        whileTap={{ scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 500, damping: 20 }}
        className="w-full py-3 px-4 rounded-[14px] flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer"
        style={{
          background: isTaken
            ? 'rgba(62,142,126,0.2)'
            : 'rgba(251,249,246,0.05)',
          border: isTaken
            ? '1px solid rgba(62,142,126,0.35)'
            : '1px solid rgba(251,249,246,0.08)',
          color: isTaken ? '#52A896' : '#EDE9E3',
        }}
        aria-label={isTaken ? 'Mark as not taken' : 'Mark as taken'}
      >
        <motion.div
          animate={isTaken ? { scale: [0.8, 1.2, 1] } : { scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
          style={{
            background: isTaken ? '#3E8E7E' : 'transparent',
            border: isTaken ? 'none' : '1.5px solid rgba(251,249,246,0.3)',
          }}
        >
          <AnimatePresence>
            {isTaken && (
              <motion.svg
                key="check"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                width="10" height="10" viewBox="0 0 10 10" fill="none"
              >
                <path d="M2 5l2 2 4-4" stroke="#FBF9F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.div>
        <span className="text-xs font-semibold select-none">
          {isTaken ? 'Completed for today ✓' : 'Mark as taken'}
        </span>
      </motion.button>
    </motion.div>
  );
}

// ─── Luxury Hero Welcome Card ─────────────────────────────────
function WelcomeHero({ userName, nextAppointment, totalMeds, takenCount, onBook, onAddMed }) {
  return (
    <div
      className="glass-card p-8 sm:p-10 relative overflow-hidden mb-10"
      style={{
        background: 'linear-gradient(135deg, rgba(23,42,38,0.85) 0%, rgba(15,30,28,0.95) 100%)',
        border: '1px solid rgba(62,142,126,0.2)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
      }}
    >
      {/* Background ambient lighting blur */}
      <div
        className="absolute -right-16 -top-16 w-80 h-80 rounded-full pointer-events-none opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(62,142,126,0.35) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -left-16 -bottom-16 w-80 h-80 rounded-full pointer-events-none opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(232,132,107,0.25) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(62,142,126,0.12)] border border-[rgba(62,142,126,0.25)] text-xs text-[#52A896] font-semibold mb-4 tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-[#52A896] animate-pulse" />
            Care Overview Synchronized
          </div>
          <h2
            className="text-3xl sm:text-4xl text-[#FBF9F6] font-normal leading-tight mb-3"
            style={{ fontFamily: 'Fraunces, serif' }}
          >
            Welcome back, <span className="text-[#52A896] font-light italic">{userName}</span>
          </h2>
          <p className="text-sm text-[#8B8680] leading-relaxed">
            Your personalized health dashboard is active. You have{' '}
            <strong className="text-[#EDE9E3]">{nextAppointment ? 1 : 0} upcoming visit</strong> and{' '}
            <strong className="text-[#EDE9E3]">{totalMeds - takenCount} pending medicine reminders</strong> scheduled for today.
          </p>
        </div>

        <div className="flex flex-wrap gap-3.5 flex-shrink-0">
          <Button variant="primary" size="md" onClick={onBook}>
            + Book Appointment
          </Button>
          <Button variant="ghost" size="md" onClick={onAddMed}>
            + Add Medicine
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Spacious Metrics Section ─────────────────────────────────
function StatsMetrics({ appointments, medicines, takenToday }) {
  const upcomingCount = appointments.filter((a) => a.Status === 'Upcoming').length;
  const totalMeds     = medicines.length;
  const takenCount    = takenToday.size;
  const adherenceRate = totalMeds > 0 ? Math.round((takenCount / totalMeds) * 100) : 100;

  const stats = [
    {
      title: 'Upcoming Consultations',
      value: upcomingCount,
      subtext: 'Scheduled with specialists',
      accent: '#52A896',
      badge: 'Active',
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="2" y="3.5" width="16" height="14" rx="3" stroke="#52A896" strokeWidth="1.6"/>
          <path d="M2 8h16" stroke="#52A896" strokeWidth="1.6"/>
        </svg>
      ),
    },
    {
      title: 'Daily Prescriptions',
      value: totalMeds,
      subtext: `${takenCount} completed today`,
      accent: '#E8846B',
      badge: 'Today',
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="6.5" y="1.5" width="7" height="11" rx="3.5" stroke="#E8846B" strokeWidth="1.6"/>
          <path d="M6.5 7h7" stroke="#E8846B" strokeWidth="1.6"/>
        </svg>
      ),
    },
    {
      title: 'Adherence Score',
      value: `${adherenceRate}%`,
      subtext: 'On-time medicine index',
      accent: '#D4A96A',
      badge: 'Optimal',
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="8" stroke="#D4A96A" strokeWidth="1.6"/>
          <path d="M6 10l3 3 5-5" stroke="#D4A96A" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
      {stats.map((s) => (
        <motion.div
          key={s.title}
          whileHover={{ y: -3 }}
          transition={{ type: 'spring', stiffness: 350, damping: 22 }}
          className="glass-card p-7 flex flex-col justify-between relative overflow-hidden"
          style={{ background: 'rgba(23,42,38,0.6)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center"
              style={{ background: `${s.accent}15`, border: `1px solid ${s.accent}30` }}
            >
              {s.icon}
            </div>
            <span
              className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full"
              style={{ background: `${s.accent}15`, color: s.accent, border: `1px solid ${s.accent}30` }}
            >
              {s.badge}
            </span>
          </div>

          <div>
            <span
              className="text-4xl text-[#FBF9F6] font-semibold leading-tight block mb-1"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              {s.value}
            </span>
            <p className="text-sm text-[#EDE9E3] font-medium">{s.title}</p>
            <p className="text-xs text-[#8B8680] mt-1">{s.subtext}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Section Header ───────────────────────────────────────────
function SectionHeader({ tag, title, subtitle, actionLabel, onAction }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
      <div>
        {tag && (
          <span className="text-[11px] font-bold text-[#52A896] uppercase tracking-[0.18em] block mb-1">
            {tag}
          </span>
        )}
        <h3
          className="text-2xl text-[#FBF9F6] font-normal"
          style={{ fontFamily: 'Fraunces, serif' }}
        >
          {title}
        </h3>
        {subtitle && <p className="text-xs text-[#8B8680] mt-1">{subtitle}</p>}
      </div>

      {actionLabel && (
        <button
          onClick={onAction}
          className="text-xs font-semibold text-[#52A896] hover:text-[#3E8E7E] transition-colors cursor-pointer flex items-center gap-1 hover:gap-2 duration-200"
        >
          <span>{actionLabel}</span>
          <span>→</span>
        </button>
      )}
    </div>
  );
}

// ─── Dashboard Page Component ─────────────────────────────────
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

  const upcomingAppts = appointments.filter((a) => a.Status === 'Upcoming');
  const todayMeds     = medicines;
  const userName      = user?.name?.split(' ')[0] || 'Patient';

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <TopBar
        title="Patient Care Dashboard"
        subtitle="Real-time health schedules & medicine reminders"
      />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl w-full mx-auto px-8 sm:px-12 py-10">
          {/* Welcome Banner */}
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
          <section className="mb-14" aria-labelledby="appointments-heading">
            <SectionHeader
              tag="Upcoming Care"
              title="Scheduled Appointments"
              subtitle={`${upcomingAppts.length} consultation${upcomingAppts.length !== 1 ? 's' : ''} on your schedule`}
              actionLabel="Book New Visit"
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
                  <Button variant="subtle" size="sm" onClick={() => navigate('/appointments/book')}>
                    Book an appointment
                  </Button>
                }
              />
            ) : (
              <div className="scroll-row">
                {upcomingAppts.map((appt) => (
                  <AppointmentCard key={appt.id} appt={appt} />
                ))}
              </div>
            )}
          </section>

          {/* Today's Medicines Section */}
          <section className="mb-10" aria-labelledby="medicines-heading">
            <SectionHeader
              tag="Daily Schedule"
              title="Today's Medicine Reminders"
              subtitle={`${takenToday.size} of ${todayMeds.length} prescriptions marked taken`}
              actionLabel="Manage Reminders"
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
                  <Button variant="subtle" size="sm" onClick={() => navigate('/medicines')}>
                    Add medicine
                  </Button>
                }
              />
            ) : (
              <div className="scroll-row">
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
