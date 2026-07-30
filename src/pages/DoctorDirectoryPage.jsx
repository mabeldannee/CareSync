import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TopBar } from '@/components/layout/TopBar';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { SkeletonGrid } from '@/components/ui/SkeletonCard';
import { useDoctorStore } from '@/store/useDoctorStore';
import { getDoctors } from '@/api/doctors';

export default function DoctorDirectoryPage() {
  const { doctors, filter, isLoading, setDoctors, setFilter, setLoading } = useDoctorStore();
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    getDoctors()
      .then(setDoctors)
      .finally(() => setLoading(false));
  }, []);

  const specializations = ['All', ...new Set(doctors.map((d) => d.Specialization))];

  const filtered = doctors.filter((d) => {
    const matchSearch = d.Name.toLowerCase().includes(search.toLowerCase()) ||
                        d.Specialization.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || d.Specialization === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#060E0B]">
      <TopBar title="Doctor Directory" />

      <main className="flex-1 overflow-y-auto p-6 sm:p-12 relative">
        <div className="grain-overlay" aria-hidden="true" />

        <div className="max-w-[1400px] w-full mx-auto relative z-10">

          {/* Search & Filter Header */}
          <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
            <div className="w-full md:w-96">
              <Input
                label="Search doctors by name or specialty..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field-glow"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto scroll-row" style={{ paddingBottom: 0 }}>
              {specializations.map((spec) => (
                <button
                  key={spec}
                  onClick={() => setFilter(spec)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300
                    ${filter === spec
                      ? 'bg-[rgba(46,204,155,0.15)] text-[#2ECC9B] border border-[#2ECC9B] shadow-[0_0_20px_rgba(46,204,155,0.1)]'
                      : 'bg-[rgba(14,34,26,0.5)] text-[#8A857D] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.15)] hover:text-[#F0EDE6]'
                    }
                  `}
                >
                  {spec}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          {isLoading ? (
            <SkeletonGrid count={8} />
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto rounded-full bg-[rgba(46,204,155,0.05)] flex items-center justify-center text-[#2ECC9B] mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="text-2xl font-display text-[#F0EDE6] mb-2">No doctors found</h3>
              <p className="text-[#8A857D] font-medium">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence>
                {filtered.map((doc, i) => (
                  <motion.div
                    key={doc.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: i * 0.05, type: 'spring' }}
                    className="glass-card p-6 flex flex-col items-center text-center group cursor-pointer border border-[rgba(255,255,255,0.06)] hover:border-[rgba(46,204,155,0.3)] bg-[rgba(10,26,20,0.7)]"
                  >
                    <div className="w-24 h-24 rounded-full mb-5 flex items-center justify-center text-2xl font-bold bg-[rgba(46,204,155,0.1)] text-[#2ECC9B] shadow-[0_0_24px_rgba(46,204,155,0.1)] group-hover:scale-110 transition-transform duration-500 ease-out">
                      {doc.Name.replace('Dr. ', '').substring(0, 2).toUpperCase()}
                    </div>
                    <h4 className="text-xl font-display font-medium text-[#F0EDE6] mb-1">{doc.Name}</h4>
                    <p className="text-sm font-semibold text-[#8A857D] mb-4">{doc.Specialization}</p>

                    <div className="flex items-center gap-4 mt-auto pt-4 w-full border-t border-[rgba(255,255,255,0.06)] justify-center">
                      <Badge variant="primary" className="!px-3 !py-1">
                        ⭐ 4.9
                      </Badge>
                      <Badge variant="default" className="!px-3 !py-1">
                        10+ yrs
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
