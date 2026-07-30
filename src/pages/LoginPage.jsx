import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HealthOrb } from '@/components/orb/HealthOrb';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuthStore } from '@/store/useAuthStore';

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
    // Simulate API latency
    await new Promise((r) => setTimeout(r, 900));
    login({ name: mode === 'signup' ? form.name : 'Mabel', email: form.email });
    navigate('/dashboard');
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: '#0F1E1C' }}
    >
      {/* ── Left: Orb Panel ───────────────────────────────── */}
      <div
        className="hidden lg:flex flex-col items-center justify-center flex-1 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0F1E1C 0%, #162422 60%, #1D2F2C 100%)',
        }}
      >
        {/* Grain */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Background radial glow */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(62,142,126,0.12) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        {/* Orb */}
        <HealthOrb className="w-[320px] h-[320px] relative z-10" />

        {/* Tagline */}
        <motion.div
          className="mt-8 text-center z-10 px-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <h2
            className="text-3xl text-[#EDE9E3] leading-tight mb-3"
            style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, fontStyle: 'italic' }}
          >
            Your health,<br />
            <span style={{ color: '#52A896', fontStyle: 'normal', fontWeight: 400 }}>
              synchronized.
            </span>
          </h2>
          <p className="text-sm text-[#8B8680] leading-relaxed max-w-xs">
            Appointments, reminders, and care — woven together in one calm space.
          </p>
        </motion.div>

        {/* Floating data labels */}
        {[
          { label: 'Next appointment', value: 'Aug 2 · 10:00 AM', left: '8%',  top: '25%', color: '#3E8E7E' },
          { label: 'Medicines today',  value: '2 of 5 taken',     right: '8%', top: '30%', color: '#E8846B' },
          { label: 'Dr. Priya Sharma', value: 'Cardiologist',      left: '6%',  bottom: '28%', color: '#D4A96A' },
        ].map((chip) => (
          <motion.div
            key={chip.label}
            className="absolute px-3 py-2 rounded-[12px] backdrop-blur-md"
            style={{
              background: 'rgba(22,36,34,0.7)',
              border: `1px solid ${chip.color}30`,
              left: chip.left,
              right: chip.right,
              top: chip.top,
              bottom: chip.bottom,
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: chip.color }}>
              {chip.label}
            </p>
            <p className="text-xs text-[#EDE9E3] font-medium mt-0.5">{chip.value}</p>
          </motion.div>
        ))}
      </div>

      {/* ── Right: Form Panel ─────────────────────────────── */}
      <div className="flex flex-col items-center justify-center w-full lg:w-[460px] flex-shrink-0 px-8 py-12 relative">

        {/* Mobile brand */}
        <div className="lg:hidden mb-10 text-center">
          <div
            className="w-10 h-10 rounded-full mx-auto mb-3 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #3E8E7E, #52A896)', boxShadow: '0 0 20px rgba(62,142,126,0.4)' }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1v14M1 8h14" stroke="#FBF9F6" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-2xl text-[#FBF9F6]" style={{ fontFamily: 'Fraunces, serif' }}>CareSync</span>
        </div>

        <div className="w-full max-w-[360px]">
          {/* Mode toggle */}
          <div
            className="flex mb-8 p-1 rounded-[14px]"
            style={{ background: 'rgba(34,51,48,0.6)', border: '1px solid rgba(251,249,246,0.06)' }}
            role="tablist"
            aria-label="Authentication mode"
          >
            {['login', 'signup'].map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => { setMode(m); setErrors({}); }}
                className="relative flex-1 py-2.5 text-sm font-medium rounded-[10px] transition-all duration-200 cursor-pointer"
                style={{ color: mode === m ? '#FBF9F6' : '#8B8680' }}
              >
                {mode === m && (
                  <motion.div
                    layoutId="tab-bg"
                    className="absolute inset-0 rounded-[10px]"
                    style={{ background: 'rgba(62,142,126,0.25)', border: '1px solid rgba(62,142,126,0.2)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 capitalize">{m === 'login' ? 'Log in' : 'Sign up'}</span>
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
              className="space-y-4"
              noValidate
            >
              <motion.div variants={itemVariants}>
                <h1
                  className="text-2xl text-[#FBF9F6] mb-1"
                  style={{ fontFamily: 'Fraunces, serif', fontWeight: 400 }}
                >
                  {mode === 'login' ? 'Welcome back' : 'Create account'}
                </h1>
                <p className="text-sm text-[#8B8680]">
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

              <motion.div variants={itemVariants} className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  loading={loading}
                >
                  {mode === 'login' ? 'Log in to CareSync' : 'Create account'}
                </Button>
              </motion.div>

              {mode === 'login' && (
                <motion.p variants={itemVariants} className="text-center text-xs text-[#8B8680]">
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => { setMode('signup'); setErrors({}); }}
                    className="text-[#52A896] hover:text-[#3E8E7E] transition-colors cursor-pointer"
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
