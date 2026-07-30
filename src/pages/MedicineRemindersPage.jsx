import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TopBar } from '@/components/layout/TopBar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { SkeletonGrid } from '@/components/ui/SkeletonCard';
import { useMedicineStore } from '@/store/useMedicineStore';
import { useAuthStore } from '@/store/useAuthStore';
import { getMedicines, addMedicine, deleteMedicine } from '@/api/medicines';

const TIME_GROUPS = [
  { key: 'Morning',   label: 'Morning',   range: [5, 12],  icon: '🌅', color: '#D4A96A', bg: 'rgba(212,169,106,0.08)' },
  { key: 'Afternoon', label: 'Afternoon', range: [12, 17], icon: '☀️',  color: '#E8846B', bg: 'rgba(232,132,107,0.08)' },
  { key: 'Evening',   label: 'Evening',   range: [17, 21], icon: '🌇', color: '#52A896', bg: 'rgba(62,142,126,0.08)'  },
  { key: 'Night',     label: 'Night',     range: [21, 5],  icon: '🌙', color: '#8B8680', bg: 'rgba(139,134,128,0.08)' },
];

function getGroupForTime(timeStr) {
  const h = parseInt(timeStr.split(':')[0]);
  if (h >= 5  && h < 12) return 'Morning';
  if (h >= 12 && h < 17) return 'Afternoon';
  if (h >= 17 && h < 21) return 'Evening';
  return 'Night';
}

// ─── Medicine item card ───────────────────────────────────────
function MedicineItem({ med, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting]     = useState(false);

  const handleDelete = async () => {
    if (!confirming) { setConfirming(true); return; }
    setDeleting(true);
    await deleteMedicine(med.id).catch(() => {});
    onDelete(med.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
      className="glass-card p-4 flex items-center gap-4"
    >
      {/* Pill icon */}
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: 'rgba(232,132,107,0.12)', border: '1px solid rgba(232,132,107,0.2)' }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <rect x="4" y="1" width="8" height="10" rx="4" stroke="#E8846B" strokeWidth="1.3"/>
          <line x1="4" y1="6" x2="12" y2="6" stroke="#E8846B" strokeWidth="1.3"/>
          <line x1="8" y1="12" x2="8" y2="15" stroke="#E8846B" strokeWidth="1.3" strokeLinecap="round"/>
          <line x1="6" y1="15" x2="10" y2="15" stroke="#E8846B" strokeWidth="1.3" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm text-[#EDE9E3] font-medium truncate">{med.MedicineName}</p>
        <p className="text-xs text-[#8B8680] mt-0.5">{med.Dosage} · {med.Time}</p>
      </div>

      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={handleDelete}
        disabled={deleting}
        className="flex-shrink-0 text-xs px-3 py-1.5 rounded-[8px] transition-all duration-200 cursor-pointer"
        style={{
          background: confirming ? 'rgba(232,132,107,0.15)' : 'transparent',
          color: confirming ? '#E8846B' : '#8B8680',
          border: confirming ? '1px solid rgba(232,132,107,0.3)' : '1px solid transparent',
        }}
        aria-label={confirming ? 'Confirm delete' : 'Delete medicine'}
      >
        {deleting ? '...' : confirming ? 'Confirm?' : '✕'}
      </motion.button>
    </motion.div>
  );
}

// ─── Time group section ───────────────────────────────────────
function TimeGroup({ group, items, onDelete }) {
  if (items.length === 0) return null;
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-3">
        <div
          className="px-3 py-1 rounded-full text-xs font-medium"
          style={{ background: group.bg, color: group.color, border: `1px solid ${group.color}30` }}
        >
          {group.icon} {group.label}
        </div>
        <span className="text-xs text-[#8B8680]">{items.length} medicine{items.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="space-y-2">
        <AnimatePresence>
          {items.map((med) => (
            <MedicineItem key={med.id} med={med} onDelete={onDelete} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Add form ─────────────────────────────────────────────────
function AddMedicineForm({ onAdd, user }) {
  const [open, setOpen]       = useState(false);
  const [form, setForm]       = useState({ MedicineName: '', Dosage: '', Time: '08:00' });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.MedicineName.trim()) errs.MedicineName = 'Medicine name required';
    if (!form.Dosage.trim()) errs.Dosage = 'Dosage required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    const data = { PatientName: user?.name || 'Patient', ...form };
    const result = await addMedicine(data);
    onAdd(result);
    setForm({ MedicineName: '', Dosage: '', Time: '08:00' });
    setLoading(false);
    setOpen(false);
  };

  return (
    <div className="mb-8">
      <AnimatePresence>
        {!open ? (
          <motion.div key="btn" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Button variant="primary" onClick={() => setOpen(true)} className="w-full sm:w-auto">
              + Add medicine reminder
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass-card p-5"
          >
            <h3 className="text-[15px] text-[#EDE9E3] mb-4" style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}>
              New medicine reminder
            </h3>
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <Input
                  label="Medicine name"
                  name="MedicineName"
                  id="med-name"
                  value={form.MedicineName}
                  onChange={handleChange}
                  error={errors.MedicineName}
                />
                <Input
                  label="Dosage (e.g. 500mg)"
                  name="Dosage"
                  id="med-dosage"
                  value={form.Dosage}
                  onChange={handleChange}
                  error={errors.Dosage}
                />
                <div>
                  <label htmlFor="med-time" className="block text-xs text-[#8B8680] font-medium uppercase tracking-wide mb-1.5 pl-1">
                    Time
                  </label>
                  <input
                    id="med-time"
                    type="time"
                    name="Time"
                    value={form.Time}
                    onChange={handleChange}
                    className="
                      w-full px-4 py-3 rounded-[14px] text-sm
                      bg-[rgba(34,51,48,0.8)] border border-[rgba(251,249,246,0.1)]
                      text-[#FBF9F6] focus:outline-none focus:border-[#3E8E7E]
                      transition-colors duration-200
                    "
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <Button type="submit" variant="primary" loading={loading}>Save reminder</Button>
                <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────
export default function MedicineRemindersPage() {
  const user = useAuthStore((s) => s.user);
  const { medicines, isLoading, setMedicines, setLoading, addMedicine: storeAdd, removeMedicine } =
    useMedicineStore();

  useEffect(() => {
    setLoading(true);
    getMedicines().then(setMedicines).finally(() => setLoading(false));
  }, []);

  const grouped = TIME_GROUPS.map((group) => ({
    ...group,
    items: medicines.filter((m) => getGroupForTime(m.Time) === group.key),
  }));

  const hasAny = medicines.length > 0;

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <TopBar
        title="Medicine Reminders"
        subtitle={`${medicines.length} reminder${medicines.length !== 1 ? 's' : ''} configured`}
      />

      <main className="flex-1 overflow-y-auto px-8 py-6">
        <AddMedicineForm onAdd={storeAdd} user={user} />

        {isLoading ? (
          <SkeletonGrid count={4} />
        ) : !hasAny ? (
          <EmptyState
            type="medicines"
            title="No medicine reminders yet"
            message="Add your daily prescriptions above — we'll help you stay on track morning, noon, and night."
          />
        ) : (
          grouped.map((g) => (
            <TimeGroup key={g.key} group={g} items={g.items} onDelete={removeMedicine} />
          ))
        )}
      </main>
    </div>
  );
}
