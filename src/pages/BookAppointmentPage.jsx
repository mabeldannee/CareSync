import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TopBar } from '@/components/layout/TopBar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useAuthStore } from '@/store/useAuthStore';
import { useAppointmentStore } from '@/store/useAppointmentStore';
import { useToastStore } from '@/store/useToastStore';
import { getDoctors } from '@/api/doctors';
import { bookAppointment } from '@/api/appointments';

const STEPS = [
  { id: 1, label: 'Specialist' },
  { id: 2, label: 'Date & Time' },
  { id: 3, label: 'Confirm' },
];

function StepIndicator({ currentStep }) {
  return (
    <div className="flex items-center justify-center mb-12">
      {STEPS.map((step, idx) => {
        const isCompleted = currentStep > step.id;
        const isActive = currentStep === step.id;
        const color = isActive || isCompleted ? '#2ECC9B' : '#5A554F';

        return (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center relative">
              <motion.div
                initial={false}
                animate={{
                  backgroundColor: isCompleted ? '#2ECC9B' : isActive ? 'rgba(46,204,155,0.15)' : 'transparent',
                  borderColor: color,
                  color: isCompleted ? '#060E0B' : color,
                }}
                className="w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-sm z-10 transition-colors duration-300"
              >
                {isCompleted ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7l3 3 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  step.id
                )}
              </motion.div>
              <span className={`absolute top-12 text-xs font-semibold whitespace-nowrap tracking-wide uppercase transition-colors duration-300`} style={{ color: isActive ? '#F0EDE6' : '#8A857D' }}>
                {step.label}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div className="w-16 sm:w-24 h-[2px] mx-2 sm:mx-4 bg-[rgba(255,255,255,0.06)] relative overflow-hidden rounded-full">
                <motion.div
                  initial={false}
                  animate={{ width: isCompleted ? '100%' : '0%' }}
                  className="absolute inset-y-0 left-0 bg-[#2ECC9B]"
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function BookAppointmentPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const addToast = useToastStore((s) => s.addToast);

  const [step, setStep] = useState(1);
  const [doctors, setDoctors] = useState([]);
  const [loadingDocs, setLoadingDocs] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  useEffect(() => {
    getDoctors().then(docs => {
      setDoctors(docs);
      setLoadingDocs(false);
    });
  }, []);

  const handleNext = () => setStep((s) => Math.min(s + 1, 3));
  const handleBack = () => setStep((s) => Math.max(s - 1, 1));

  const handleBook = async () => {
    setSubmitting(true);
    try {
      const payload = {
        PatientName: user?.name || 'Mabel',
        DoctorName: selectedDoctor.Name,
        AppointmentDate: selectedDate,
        AppointmentTime: selectedTime,
        Status: 'Upcoming',
      };
      await bookAppointment(payload);
      // Let the Dashboard re-fetch via store on load, or we could add to store directly.
      // Since Dashboard calls getAppointments on mount, it will be in sync.
      addToast('Appointment booked successfully!');
      navigate('/dashboard');
    } catch (err) {
      addToast('Failed to book appointment', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:30 PM', '04:45 PM'];

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#060E0B]">
      <TopBar title="Book Appointment" />

      <main className="flex-1 overflow-y-auto p-6 sm:p-12 relative">
        <div className="grain-overlay" aria-hidden="true" />

        <div className="max-w-3xl mx-auto relative z-10">
          <StepIndicator currentStep={step} />

          <div className="glass-card p-8 sm:p-12 mt-16 min-h-[460px] flex flex-col border border-[rgba(255,255,255,0.06)] bg-[rgba(10,26,20,0.7)] shadow-2xl">
            <AnimatePresence mode="wait">
              {/* STEP 1: Select Doctor */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 flex flex-col"
                >
                  <h3 className="text-2xl font-display font-medium text-[#F0EDE6] mb-6">Select a Specialist</h3>
                  {loadingDocs ? (
                    <div className="flex items-center justify-center h-48 text-[#8A857D]">Loading directory...</div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                      {doctors.map((doc) => {
                        const isSel = selectedDoctor?.id === doc.id;
                        return (
                          <div
                            key={doc.id}
                            onClick={() => setSelectedDoctor(doc)}
                            className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center gap-4
                              ${isSel
                                ? 'bg-[rgba(46,204,155,0.1)] border-[#2ECC9B] shadow-[0_0_24px_rgba(46,204,155,0.15)]'
                                : 'bg-[rgba(14,34,26,0.5)] border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.15)]'
                              }
                            `}
                          >
                            <div className="w-12 h-12 rounded-full bg-[rgba(46,204,155,0.1)] text-[#2ECC9B] flex items-center justify-center font-bold">
                              {doc.Name.replace('Dr. ', '').substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-semibold text-[#F0EDE6]">{doc.Name}</p>
                              <p className="text-sm text-[#8A857D] font-medium mt-0.5">{doc.Specialization}</p>
                            </div>
                            {isSel && (
                              <div className="ml-auto w-5 h-5 rounded-full bg-[#2ECC9B] flex items-center justify-center text-[#060E0B]">
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                  <path d="M2 5l2 2 4-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              )}

              {/* STEP 2: Date & Time */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 flex flex-col"
                >
                  <h3 className="text-2xl font-display font-medium text-[#F0EDE6] mb-8">Choose Date & Time</h3>
                  <div className="space-y-8 flex-1">
                    <div>
                      <label className="block text-xs font-bold text-[#8A857D] uppercase tracking-wider mb-3">Select Date</label>
                      <Input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="max-w-md"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#8A857D] uppercase tracking-wider mb-3">Available Slots</label>
                      <div className="grid grid-cols-3 gap-3 max-w-md">
                        {timeSlots.map((time) => {
                          const isSel = selectedTime === time;
                          return (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={`py-3 rounded-xl text-sm font-semibold transition-all duration-200 border
                                ${isSel
                                  ? 'bg-[rgba(46,204,155,0.15)] text-[#2ECC9B] border-[#2ECC9B]'
                                  : 'bg-[rgba(14,34,26,0.5)] text-[#F0EDE6] border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.2)]'
                                }
                              `}
                            >
                              {time}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Confirm */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 flex flex-col items-center justify-center text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-[rgba(46,204,155,0.1)] flex items-center justify-center text-[#2ECC9B] mb-6 shadow-[0_0_40px_rgba(46,204,155,0.15)]">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                      <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-display font-medium text-[#F0EDE6] mb-2">Review Details</h3>
                  <p className="text-[#8A857D] mb-8 max-w-sm font-medium">Please confirm your appointment details before finalizing the booking.</p>

                  <div className="w-full max-w-md bg-[rgba(14,34,26,0.6)] rounded-2xl border border-[rgba(255,255,255,0.06)] p-6 text-left">
                    <div className="flex items-center justify-between py-3 border-b border-[rgba(255,255,255,0.06)]">
                      <span className="text-[#8A857D] text-sm">Specialist</span>
                      <span className="text-[#F0EDE6] font-semibold">{selectedDoctor?.Name}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-[rgba(255,255,255,0.06)]">
                      <span className="text-[#8A857D] text-sm">Date</span>
                      <span className="text-[#F0EDE6] font-semibold">{selectedDate}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-[rgba(255,255,255,0.06)]">
                      <span className="text-[#8A857D] text-sm">Time</span>
                      <span className="text-[#F0EDE6] font-semibold">{selectedTime}</span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <span className="text-[#8A857D] text-sm">Patient</span>
                      <span className="text-[#F0EDE6] font-semibold">{user?.name || 'Mabel'}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Actions */}
            <div className="mt-auto pt-8 flex items-center justify-between border-t border-[rgba(255,255,255,0.06)]">
              <Button variant="ghost" onClick={handleBack} disabled={step === 1 || submitting}>
                Back
              </Button>
              {step < 3 ? (
                <Button
                  variant="primary"
                  onClick={handleNext}
                  disabled={(step === 1 && !selectedDoctor) || (step === 2 && (!selectedDate || !selectedTime))}
                >
                  Continue
                </Button>
              ) : (
                <Button variant="primary" onClick={handleBook} loading={submitting}>
                  Confirm Booking
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
