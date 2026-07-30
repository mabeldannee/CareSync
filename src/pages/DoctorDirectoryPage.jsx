import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TopBar } from '@/components/layout/TopBar';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { SkeletonGrid } from '@/components/ui/SkeletonCard';
import { useDoctorStore } from '@/store/useDoctorStore';
import { getDoctors } from '@/api/doctors';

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

// ─── Filter chip ──────────────────────────────────────────────
function FilterChip({ label, active, onClick }) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap"
      style={{
        background: active ? 'rgba(62,142,126,0.2)' : 'rgba(34,51,48,0.8)',
        border: active ? '1.5px solid #3E8E7E' : '1px solid rgba(251,249,246,0.08)',
        color: active ? '#52A896' : '#8B8680',
      }}
      aria-pressed={active}
    >
      {label}
    </motion.button>
  );
}

// ─── Doctor card ──────────────────────────────────────────────
function DoctorCard({ doctor }) {
  const initials = doctor.Name.split(' ')
    .filter((w) => w !== 'Dr.')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      whileHover={{ y: -3 }}
      className="glass-card p-5 flex items-start gap-4"
    >
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0"
        style={{
          background: 'linear-gradient(135deg, rgba(62,142,126,0.2), rgba(62,142,126,0.06))',
          color: '#52A896',
          border: '1px solid rgba(62,142,126,0.2)',
        }}
        aria-hidden="true"
      >
        {initials}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[15px] text-[#EDE9E3] font-medium mb-1 truncate">{doctor.Name}</p>
        <Badge variant={SPECIALIZATION_COLORS[doctor.Specialization] || 'warm'}>
          {doctor.Specialization}
        </Badge>

        {/* Simulated availability indicator */}
        <div className="flex items-center gap-1.5 mt-3">
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ background: '#3E8E7E', boxShadow: '0 0 5px rgba(62,142,126,0.6)' }}
            aria-hidden="true"
          />
          <span className="text-xs text-[#8B8680]">Accepting appointments</span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────
export default function DoctorDirectoryPage() {
  const { doctors, filter, isLoading, setDoctors, setFilter, setLoading } = useDoctorStore();

  useEffect(() => {
    setLoading(true);
    getDoctors().then(setDoctors).finally(() => setLoading(false));
  }, []);

  const specializations = ['All', ...new Set(doctors.map((d) => d.Specialization))];
  const filtered = filter === 'All' ? doctors : doctors.filter((d) => d.Specialization === filter);

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <TopBar
        title="Doctor Directory"
        subtitle={`${doctors.length} doctors available`}
      />

      <main className="flex-1 overflow-y-auto px-8 py-6">
        {/* Filter chips */}
        <div className="scroll-row mb-6 pb-0" role="group" aria-label="Filter by specialization">
          {specializations.map((spec) => (
            <FilterChip
              key={spec}
              label={spec}
              active={filter === spec}
              onClick={() => setFilter(spec)}
            />
          ))}
        </div>

        {isLoading ? (
          <SkeletonGrid count={8} />
        ) : filtered.length === 0 ? (
          <EmptyState
            type="doctors"
            title="No doctors found"
            message="Try a different specialization filter."
          />
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            <AnimatePresence>
              {filtered.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>
    </div>
  );
}
