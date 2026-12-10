import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { UserPlus, User, Mail, Phone, Building2, Lock, GraduationCap, Briefcase, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getDashboardPathByRole } from '../components/ProtectedRoute';
import { AnimatedInput } from '../components/AnimatedInput';
import { AnimatedButton } from '../components/AnimatedButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { authIllustrationImg } from '../assets/images';
import { fadeUp, slideLeft } from '../utils/animations';

const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: 'Enter a password', color: 'bg-slate-200 dark:bg-slate-700' };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-[#EF4444]' };
  if (score === 2) return { score: 2, label: 'Fair', color: 'bg-[#F59E0B]' };
  if (score === 3) return { score: 3, label: 'Good', color: 'bg-[#2563EB]' };
  return { score: 4, label: 'Strong', color: 'bg-[#16A34A]' };
};

export const RegisterPage = () => {
  const { register } = useAuth();
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: 'applicant',
    companyName: '',
    password: '',
    confirmPassword: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const strength = useMemo(() => getPasswordStrength(form.password), [form.password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.fullName.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }
    if (form.password.length < 8 || !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.password)) {
      setError('Password must be at least 8 characters and include uppercase, lowercase, and a number.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const user = await register({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        role: form.role,
        companyName: form.role === 'recruiter' ? form.companyName.trim() : undefined,
        password: form.password,
      });
      showSuccess('Account created successfully!');
      navigate(getDashboardPathByRole(user.role), { replace: true });
    } catch (err) {
      const msg = err.message || 'Registration failed.';
      setError(msg);
      showError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-6xl items-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-12">
        {/* Left: Form */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="p-6 sm:p-10 lg:col-span-7"
        >
          <div>
            <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
              Create Your HireFlow Account
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Register as an Applicant to apply for jobs or as a Recruiter to hire talent.
            </p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-[#EF4444] dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-300"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'applicant', label: 'I am an Applicant', sub: 'Find internships & jobs', icon: GraduationCap },
                { value: 'recruiter', label: 'I am a Recruiter', sub: 'Hire & schedule interviews', icon: Briefcase },
              ].map((roleOption) => {
                const Icon = roleOption.icon;
                const active = form.role === roleOption.value;
                return (
                  <motion.button
                    key={roleOption.value}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setForm({ ...form, role: roleOption.value })}
                    className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-left transition-all ${
                      active
                        ? 'border-[#5145CD] bg-indigo-50/70 text-[#5145CD] ring-2 ring-[#5145CD]/15 dark:border-[#8B5CF6] dark:bg-indigo-500/15 dark:text-white'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${active ? 'text-[#5145CD] dark:text-[#8B5CF6]' : 'text-slate-400'}`} />
                    <div>
                      <p className="text-xs font-bold sm:text-sm">{roleOption.label}</p>
                      <p className="hidden text-[11px] opacity-80 sm:block">{roleOption.sub}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <AnimatedInput
              id="fullName"
              label="Full Name *"
              type="text"
              icon={User}
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="Alex Rivera"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <AnimatedInput
                id="reg-email"
                label="Email Address *"
                type="email"
                icon={Mail}
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="alex@example.com"
              />
              <AnimatedInput
                id="phone"
                label="Phone Number"
                type="text"
                icon={Phone}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+1-555-0199"
              />
            </div>

            <AnimatePresence>
              {form.role === 'recruiter' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <AnimatedInput
                    id="companyName"
                    label="Company Name"
                    type="text"
                    icon={Building2}
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    placeholder="Acme Tech Corp"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid gap-3 sm:grid-cols-2">
              <AnimatedInput
                id="reg-password"
                label="Password *"
                type="password"
                icon={Lock}
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Min 8 chars, Aa1"
              />
              <AnimatedInput
                id="confirmPassword"
                label="Confirm Password *"
                type="password"
                icon={Lock}
                required
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                placeholder="Repeat password"
              />
            </div>

            {/* Password Strength Indicator */}
            {form.password && (
              <div className="space-y-1.5 rounded-xl bg-[#F8FAFC] p-3 dark:bg-slate-800/70">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-400">Password strength</span>
                  <span className="font-bold text-[#111827] dark:text-white">{strength.label}</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`h-1.5 rounded-full transition-colors duration-300 ${
                        strength.score >= step ? strength.color : 'bg-slate-200 dark:bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            <AnimatedButton type="submit" loading={submitting} className="w-full">
              {!submitting && <UserPlus className="h-4 w-4" />}
              {submitting ? 'Creating Account...' : 'Create Account'}
            </AnimatedButton>
          </form>

          <p className="mt-5 text-center text-sm text-slate-600 dark:text-slate-400">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-[#5145CD] hover:underline dark:text-indigo-400">
              Sign in
            </Link>
          </p>
        </motion.div>

        {/* Right: Visual Panel */}
        <motion.div
          variants={slideLeft}
          initial="hidden"
          animate="visible"
          className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#111827] via-[#312E81] to-[#5145CD] p-9 text-white lg:col-span-5 lg:flex"
        >
          <div className="animate-floatSlow pointer-events-none absolute -bottom-14 -left-14 h-56 w-56 rounded-full bg-[#06B6D4]/20 blur-3xl" />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-indigo-100">
              <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />
              Launch Your HireFlow Journey
            </span>
            <h2 className="mt-4 text-2xl font-bold leading-snug">
              Built for students launching internships and teams scaling hiring.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-indigo-100/90">
              Create your account once to save roles, track interviews, or manage candidates seamlessly.
            </p>
          </div>

          <div className="relative z-10 overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 shadow-xl backdrop-blur">
            <ImageWithFallback
              src={authIllustrationImg}
              alt="Students and recruiters connecting on HireFlow"
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
