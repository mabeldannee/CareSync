import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HealthOrb } from '@/components/orb/HealthOrb';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function LoginPage() {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const login = useAuthStore((s) => s.login);
  const addToast = useToastStore((s) => s.addToast);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (mode === 'signup' && !form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.password.trim()) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Minimum 6 characters';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const userName = mode === 'signup' ? form.name : 'Mabel';
    login({ name: userName, email: form.email });
    addToast(`Welcome back, ${userName}!`);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-[#060E0B] relative overflow-hidden">
      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* ── Left: Orb Showcase Panel ───────────────────────── */}
      <div
        className="hidden lg:flex flex-col items-center justify-center flex-1 relative overflow-hidden p-12"
        style={{
          background: 'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(46,204,155,0.1) 0%, rgba(6,14,11,0.95) 100%)',
        }}
      >
        {/* Orb */}
        <HealthOrb className="w-[380px] h-[380px] relative z-10" />

        {/* Tagline */}
        <motion.div
          className="mt-8 text-center z-10 px-8 max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <h2 className="text-4xl text-[#F0EDE6] leading-tight mb-3 font-display font-light">
            Your health,<br />
            <span className="italic font-normal text-[#2ECC9B]">
              synchronized.
            </span>
          </h2>
          <p className="text-sm text-[#8A857D] leading-relaxed">
            Appointments, reminders, and care — woven together in one calm space.
          </p>
        </motion.div>

        {/* Floating glass data labels */}
        {[
          { label: 'Today\'s meds', value: '2 of 5 taken', right: '10%', top: '28%', color: '#E8846B' },
        ].map((chip, index) => (
          <motion.div
            key={chip.label}
            className="absolute px-5 py-3 rounded-2xl glass-card border border-[rgba(255,255,255,0.06)]"
            style={{
              background: 'rgba(14, 34, 26, 0.55)',
              left: chip.left,
              right: chip.right,
              top: chip.top,
              bottom: chip.bottom,
            }}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1 + index * 0.15, duration: 0.6, type: 'spring' }}
          >
            <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: chip.color }}>
              {chip.label}
            </p>
            <p className="text-sm text-[#F0EDE6] font-semibold mt-1 font-mono">{chip.value}</p>
          </motion.div>
        ))}
      </div>

      {/* ── Right: Form Panel ─────────────────────────────── */}
      <div className="flex flex-col items-center justify-center w-full lg:w-[480px] flex-shrink-0 px-8 py-12 relative z-10">

        {/* Mobile brand */}
        <div className="lg:hidden mb-8 text-center">
          <div
            className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center bg-[rgba(46,204,155,0.12)] text-[#2ECC9B]"
            style={{ boxShadow: '0 0 24px rgba(46,204,155,0.2)' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-2xl text-[#F0EDE6] font-display font-medium">CareSync</span>
        </div>

        <div className="w-full max-w-[380px] glass-card p-10 rounded-3xl border border-[rgba(255,255,255,0.06)] bg-[rgba(10,26,20,0.8)] shadow-2xl">
          {/* Mode toggle */}
          <div
            className="flex mb-8 p-1.5 rounded-2xl bg-[#060E0B] border border-[rgba(255,255,255,0.06)]"
            role="tablist"
            aria-label="Authentication mode"
          >
            {['login', 'signup'].map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => { setMode(m); setErrors({}); }}
                className="relative flex-1 py-3 text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 cursor-pointer"
                style={{ color: mode === m ? '#F0EDE6' : '#8A857D' }}
              >
                {mode === m && (
                  <motion.div
                    layoutId="tab-bg"
                    className="absolute inset-0 rounded-xl bg-[rgba(46,204,155,0.15)] border border-[rgba(46,204,155,0.25)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{m === 'login' ? 'Log in' : 'Sign up'}</span>
              </button>
            ))}
          </div>

          {/* Form */}
          <AnimatePresence mode="wait">
            <motion.form
              key={mode}
              onSubmit={handleSubmit}
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
              className="space-y-5"
              noValidate
            >
              <motion.div variants={itemVariants} className="mb-6">
                <h1 className="text-3xl text-[#F0EDE6] mb-2 font-display font-medium tracking-tight">
                  {mode === 'login' ? 'Welcome back' : 'Create account'}
                </h1>
                <p className="text-sm text-[#8A857D] font-medium">
                  {mode === 'login'
                    ? 'Log in to manage your care.'
                    : 'Start your health journey today.'}
                </p>
              </motion.div>

              {mode === 'signup' && (
                <motion.div variants={itemVariants}>
                  <Input
                    label="Full name"
                    name="name"
                    id="auth-name"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                    autoComplete="name"
                  />
                </motion.div>
              )}

              <motion.div variants={itemVariants}>
                <Input
                  label="Email address"
                  name="email"
                  id="auth-email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  error={errors.email}
                  autoComplete="email"
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <Input
                  label="Password"
                  name="password"
                  id="auth-password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  error={errors.password}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
              </motion.div>

              <motion.div variants={itemVariants} className="pt-4">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full text-sm tracking-wide"
                  loading={loading}
                >
                  {mode === 'login' ? 'Log in to CareSync' : 'Create account'}
                </Button>
              </motion.div>

              {mode === 'login' && (
                <motion.p variants={itemVariants} className="text-center text-sm text-[#8A857D] pt-2">
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => { setMode('signup'); setErrors({}); }}
                    className="text-[#2ECC9B] hover:text-[#1E8E6E] hover:underline font-semibold transition-colors cursor-pointer"
                  >
                    Sign up
                  </button>
                </motion.p>
              )}
            </motion.form>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
