import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TopBar } from '@/components/layout/TopBar';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { SkeletonGrid } from '@/components/ui/SkeletonCard';
import { useDoctorStore } from '@/store/useDoctorStore';
import { useAppointmentStore } from '@/store/useAppointmentStore';
import { useAuthStore } from '@/store/useAuthStore';
import { getDoctors } from '@/api/doctors';
import { bookAppointment } from '@/api/appointments';

const STEPS = ['Choose Doctor', 'Pick Date & Time', 'Confirm'];

const TIME_SLOTS = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '2:00 PM',  '2:30 PM',
  '3:00 PM',  '3:30 PM',  '4:00 PM',  '4:30 PM',
];

const SPECIALIZATION_COLORS = {
  Cardiologist:      'coral',
  Neurologist:       'amber',
  Dermatologist:     'emerald',
  Orthopedist:       'warm',
  Pediatrician:      'emerald',
  Psychiatrist:      'amber',
  Oncologist:        'coral',
  'General Physician': 'warm',
};

// ─── Step indicator ───────────────────────────────────────────
function StepIndicator({ current }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {STEPS.map((label, i) => (
        <div key={label} className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{
                backgroundColor: i < current ? '#3E8E7E' : i === current ? '#52A896' : 'rgba(139,134,128,0.2)',
                borderColor: i === current ? '#52A896' : 'transparent',
              }}
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border-2"
              style={{ color: i <= current ? '#FBF9F6' : '#8B8680' }}
            >
              {i < current ? (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="#FBF9F6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : i + 1}
            </motion.div>
            <span
              className="text-xs hidden sm:block"
              style={{ color: i === current ? '#EDE9E3' : '#8B8680' }}
            >
              {label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div className="flex-1 h-px mx-1" style={{ background: i < current ? '#3E8E7E' : 'rgba(139,134,128,0.2)', width: 24 }} />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Step 1: Doctor grid ──────────────────────────────────────
function DoctorStep({ doctors, selected, onSelect, loading }) {
  return loading ? (
    <SkeletonGrid count={6} />
  ) : doctors.length === 0 ? (
    <EmptyState type="doctors" title="No doctors available" message="Please check back later." />
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {doctors.map((doc) => {
        const isSelected = selected?.id === doc.id;
        return (
          <motion.div
            key={doc.id}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onClick={() => onSelect(doc)}
            className="glass-card p-5 cursor-pointer transition-all duration-200"
            style={{
              border: isSelected ? '1.5px solid #3E8E7E' : '1px solid rgba(251,249,246,0.08)',
              boxShadow: isSelected ? '0 0 0 4px rgba(62,142,126,0.12)' : undefined,
            }}
            role="radio"
            aria-checked={isSelected}
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelect(doc)}
          >
            {/* Avatar */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold mb-3"
              style={{
                background: isSelected ? 'rgba(62,142,126,0.25)' : 'rgba(62,142,126,0.1)',
                color: '#52A896',
                border: '1px solid rgba(62,142,126,0.2)',
              }}
            >
              {doc.Name.split(' ').filter((w) => w !== 'Dr.').map((w) => w[0]).join('').slice(0, 2)}
            </div>

            <p className="text-[15px] text-[#EDE9E3] font-medium mb-1">{doc.Name}</p>
            <Badge variant={SPECIALIZATION_COLORS[doc.Specialization] || 'warm'}>
              {doc.Specialization}
            </Badge>

            {isSelected && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-3 flex items-center gap-1.5"
              >
                <div className="w-4 h-4 rounded-full bg-[#3E8E7E] flex items-center justify-center">
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                    <path d="M1.5 4l2 2 3-3" stroke="#FBF9F6" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <span className="text-xs text-[#52A896] font-medium">Selected</span>
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

// ─── Step 2: Date + time ──────────────────────────────────────
function DateTimeStep({ date, time, onDate, onTime }) {
  const today = new Date().toISOString().split('T')[0];
  return (
    <div className="space-y-6 max-w-lg">
      <div>
        <label htmlFor="appt-date" className="block text-xs text-[#8B8680] uppercase tracking-wider font-medium mb-2 pl-1">
          Select date
        </label>
        <input
          id="appt-date"
          type="date"
          min={today}
          value={date}
          onChange={(e) => onDate(e.target.value)}
          className="
            w-full px-4 py-3 rounded-[14px] text-sm
            bg-[rgba(34,51,48,0.8)] border border-[rgba(251,249,246,0.1)]
            text-[#FBF9F6] focus:outline-none focus:border-[#3E8E7E]
            transition-colors duration-200
          "
          style={{ colorScheme: 'dark' }}
        />
      </div>

      <div>
        <p className="text-xs text-[#8B8680] uppercase tracking-wider font-medium mb-3 pl-1">
          Available time slots
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
          {TIME_SLOTS.map((slot) => (
            <motion.button
              key={slot}
              whileTap={{ scale: 0.95 }}
              onClick={() => onTime(slot)}
              className="py-2 px-3 rounded-[10px] text-sm font-medium transition-all duration-200 cursor-pointer"
              style={{
                background: time === slot ? 'rgba(62,142,126,0.25)' : 'rgba(34,51,48,0.8)',
                border: time === slot ? '1.5px solid #3E8E7E' : '1px solid rgba(251,249,246,0.08)',
                color: time === slot ? '#52A896' : '#8B8680',
              }}
              aria-pressed={time === slot}
            >
              {slot}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Step 3: Confirm ──────────────────────────────────────────
function ConfirmStep({ doctor, date, time }) {
  const formatted = date
    ? new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
    : '';
  return (
    <div className="max-w-md">
      <div className="glass-card p-6 space-y-5">
        <h3 className="text-xs text-[#8B8680] uppercase tracking-wider font-medium">Booking summary</h3>

        {[
          { label: 'Doctor', value: doctor?.Name },
          { label: 'Specialization', value: doctor?.Specialization },
          { label: 'Date', value: formatted },
          { label: 'Time', value: time },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between py-2" style={{ borderBottom: '1px solid rgba(251,249,246,0.06)' }}>
            <span className="text-sm text-[#8B8680]">{label}</span>
            <span className="text-sm text-[#EDE9E3] font-medium">{value}</span>
          </div>
        ))}

        <div
          className="flex items-center gap-2 p-3 rounded-[12px]"
          style={{ background: 'rgba(62,142,126,0.08)', border: '1px solid rgba(62,142,126,0.15)' }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="6" stroke="#52A896" strokeWidth="1.2"/>
            <path d="M7 4.5v3.5l2 1.5" stroke="#52A896" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          <p className="text-xs text-[#52A896]">
            You'll receive a confirmation reminder before your visit.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────
export default function BookAppointmentPage() {
  const navigate  = useNavigate();
  const user      = useAuthStore((s) => s.user);
  const { doctors, isLoading, setDoctors, setLoading } = useDoctorStore();
  const addAppointment = useAppointmentStore((s) => s.addAppointment);

  const [step, setStep] = useState(0);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate]     = useState('');
  const [selectedTime, setSelectedTime]     = useState('');
  const [submitting, setSubmitting]         = useState(false);
  const [success, setSuccess]               = useState(false);

  useEffect(() => {
    if (doctors.length === 0) {
      setLoading(true);
      getDoctors().then(setDoctors).finally(() => setLoading(false));
    }
  }, []);

  const canNext = () => {
    if (step === 0) return !!selectedDoctor;
    if (step === 1) return !!selectedDate && !!selectedTime;
    return true;
  };

  const handleConfirm = async () => {
    setSubmitting(true);
    const data = {
      PatientName: user?.name || 'Patient',
      DoctorName: selectedDoctor.Name,
      Date: selectedDate,
      Time: selectedTime,
      Status: 'Upcoming',
      Specialization: selectedDoctor.Specialization,
    };
    const result = await bookAppointment(data);
    addAppointment(result);
    setSuccess(true);
    setSubmitting(false);
  };

  const pageVariants = {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    exit:    { opacity: 0, x: -30 },
  };

  if (success) {
    return (
      <div className="flex-1 flex flex-col">
        <TopBar title="Book Appointment" />
        <div className="flex-1 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center px-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.1 }}
              className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center"
              style={{ background: 'rgba(62,142,126,0.2)', border: '2px solid #3E8E7E' }}
            >
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M5 14l6 6 12-12" stroke="#52A896" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
            <h2 className="text-2xl text-[#EDE9E3] mb-2" style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}>
              Appointment booked!
            </h2>
            <p className="text-sm text-[#8B8680] mb-6 max-w-xs">
              Your appointment with {selectedDoctor?.Name} on{' '}
              {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} at {selectedTime} is confirmed.
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="primary" onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
              <Button variant="ghost" onClick={() => { setSuccess(false); setStep(0); setSelectedDoctor(null); setSelectedDate(''); setSelectedTime(''); }}>
                Book another
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <TopBar title="Book Appointment" subtitle="Schedule a visit with your doctor" />

      <main className="flex-1 overflow-y-auto px-8 py-6">
        <StepIndicator current={step} />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 0 && (
              <DoctorStep
                doctors={doctors}
                selected={selectedDoctor}
                onSelect={setSelectedDoctor}
                loading={isLoading}
              />
            )}
            {step === 1 && (
              <DateTimeStep
                date={selectedDate}
                time={selectedTime}
                onDate={setSelectedDate}
                onTime={setSelectedTime}
              />
            )}
            {step === 2 && (
              <ConfirmStep doctor={selectedDoctor} date={selectedDate} time={selectedTime} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex gap-3 mt-8">
          {step > 0 && (
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
              ← Back
            </Button>
          )}
          {step < 2 ? (
            <Button
              variant="primary"
              disabled={!canNext()}
              onClick={() => setStep((s) => s + 1)}
            >
              Continue →
            </Button>
          ) : (
            <Button
              variant="primary"
              loading={submitting}
              onClick={handleConfirm}
            >
              Confirm Booking
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}
