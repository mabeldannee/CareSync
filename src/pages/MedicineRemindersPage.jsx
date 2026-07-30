import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TopBar } from '@/components/layout/TopBar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useMedicineStore } from '@/store/useMedicineStore';
import { useAuthStore } from '@/store/useAuthStore';
import { getMedicines, addMedicine, deleteMedicine } from '@/api/medicines';

// ─── Constants ────────────────────────────────────────────────
const TIME_GROUPS = [
  { id: 'morning', label: 'Morning', range: [0, 11] },
  { id: 'afternoon', label: 'Afternoon', range: [12, 16] },
  { id: 'evening', label: 'Evening', range: [17, 20] },
  { id: 'night', label: 'Night', range: [21, 23] },
];

function MedicineItem({ med }) {
  const toggleTaken = useMedicineStore((s) => s.toggleTaken);
  const isTaken = useMedicineStore((s) => s.isTaken(med.id));
  const removeMedicine = useMedicineStore((s) => s.removeMedicine);

  const handleDelete = async (e) => {
    e.stopPropagation();
    try {
      await deleteMedicine(med.id);
      removeMedicine(med.id);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ scale: 1.01, y: -2 }}
      onClick={() => toggleTaken(med.id)}
      className="glass-card p-5 flex items-center justify-between cursor-pointer group transition-all duration-300"
      style={{
        opacity: isTaken ? 0.65 : 1,
        borderColor: isTaken ? 'rgba(46,204,155,0.2)' : 'rgba(255,255,255,0.06)',
        background: isTaken ? 'rgba(46,204,155,0.05)' : 'rgba(14,34,26,0.55)',
      }}
    >
      <div className="flex items-center gap-4">
        {/* Animated Checkbox */}
        <div
          className="w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300 flex-shrink-0"
          style={{
            borderColor: isTaken ? '#2ECC9B' : 'rgba(255,255,255,0.15)',
            background: isTaken ? '#2ECC9B' : 'transparent',
          }}
        >
          <motion.svg
            initial={false}
            animate={{ scale: isTaken ? 1 : 0, opacity: isTaken ? 1 : 0 }}
            width="12"
            height="12"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path d="M2.5 7l3 3 6-6" stroke="#060E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </div>

        <div>
          <h4
            className="text-lg font-semibold transition-all duration-200"
            style={{
              textDecoration: isTaken ? 'line-through' : 'none',
              color: isTaken ? '#2ECC9B' : '#F0EDE6',
            }}
          >
            {med.MedicineName}
          </h4>
          <div className="flex items-center gap-3 text-sm font-medium text-[#8A857D] mt-0.5">
            <span>{med.Dosage}</span>
            <span className="w-1 h-1 rounded-full bg-[rgba(255,255,255,0.15)]" />
            <span className="flex items-center gap-1.5 text-[#2ECC9B]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.2" />
                <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              {med.ReminderTime}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={handleDelete}
        className="opacity-0 group-hover:opacity-100 p-2 text-[#8A857D] hover:text-[#E8846B] transition-colors"
        aria-label="Delete medicine"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </motion.div>
  );
}

export default function MedicineRemindersPage() {
  const user = useAuthStore((s) => s.user);
  const { medicines, setMedicines, isLoading, setLoading, takenToday } = useMedicineStore();

  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', dosage: '', time: '08:00' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setLoading(true);
    getMedicines()
      .then(setMedicines)
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name || !form.dosage || !form.time) return;

    setSubmitting(true);
    try {
      const newMed = await addMedicine({
        PatientName: user?.name || 'Mabel',
        MedicineName: form.name,
        Dosage: form.dosage,
        ReminderTime: form.time,
      });
      useMedicineStore.getState().addMedicine(newMed);
      setForm({ name: '', dosage: '', time: '08:00' });
      setShowAdd(false);
    } finally {
      setSubmitting(false);
    }
  };

  const getGroupedMedicines = () => {
    const groups = { morning: [], afternoon: [], evening: [], night: [] };
    medicines.forEach((med) => {
      const h = parseInt(med.ReminderTime.split(':')[0]);
      const g = TIME_GROUPS.find((grp) => h >= grp.range[0] && h <= grp.range[1]);
      if (g) groups[g.id].push(med);
    });
    return groups;
  };

  const grouped = getGroupedMedicines();
  const totalMeds = medicines.length;
  const takenCount = takenToday.size;
  const progressPercent = totalMeds === 0 ? 0 : Math.round((takenCount / totalMeds) * 100);

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#060E0B]">
      <TopBar title="Medicine Reminders" />

      <main className="flex-1 overflow-y-auto p-6 sm:p-12 relative">
        <div className="grain-overlay" aria-hidden="true" />

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Header & Progress */}
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl font-display font-medium text-[#F0EDE6] mb-3">Daily Regimen</h2>
              <p className="text-[#8A857D] font-medium">
                {takenCount} of {totalMeds} medicines taken today
              </p>
            </div>
            <Button
              variant={showAdd ? 'subtle' : 'primary'}
              onClick={() => setShowAdd(!showAdd)}
              className="flex-shrink-0"
            >
              {showAdd ? 'Cancel' : '+ Add Medicine'}
            </Button>
          </div>

          <div className="mb-14 p-1 rounded-full bg-[rgba(255,255,255,0.04)] h-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, type: 'spring' }}
              className="h-full rounded-full bg-gradient-to-r from-[#1E8E6E] to-[#2ECC9B] shadow-[0_0_16px_rgba(46,204,155,0.4)]"
            />
          </div>

          {/* Add Form */}
          <AnimatePresence>
            {showAdd && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: 'auto', marginBottom: 40 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                className="overflow-hidden"
              >
                <form onSubmit={handleAdd} className="glass-card p-6 border border-[rgba(255,255,255,0.06)] bg-[rgba(10,26,20,0.8)]">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <Input
                      label="Medicine Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Vitamin D3"
                      autoFocus
                    />
                    <Input
                      label="Dosage"
                      value={form.dosage}
                      onChange={(e) => setForm({ ...form, dosage: e.target.value })}
                      placeholder="e.g. 1000 IU"
                    />
                    <Input
                      type="time"
                      label="Time"
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button type="submit" variant="primary" loading={submitting}>
                      Save Reminder
                    </Button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Medicine List */}
          {isLoading ? (
            <div className="text-[#8A857D] text-center py-12">Loading medicines...</div>
          ) : totalMeds === 0 ? (
            <div className="text-[#8A857D] text-center py-12 glass-card rounded-3xl">
              No medicines scheduled. Click Add Medicine to start.
            </div>
          ) : (
            <div className="space-y-12">
              {TIME_GROUPS.map((group) => {
                const meds = grouped[group.id];
                if (meds.length === 0) return null;

                return (
                  <div key={group.id}>
                    <div className="flex items-center justify-center gap-4 mb-6 w-full">
                      <div className="h-[1px] flex-1 bg-[rgba(255,255,255,0.06)]" />
                      <h3 className="text-lg font-display font-medium text-[#F0EDE6] tracking-widest uppercase">{group.label}</h3>
                      <div className="h-[1px] flex-1 bg-[rgba(255,255,255,0.06)]" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <AnimatePresence>
                        {meds.map((med) => (
                          <MedicineItem key={med.id} med={med} />
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}