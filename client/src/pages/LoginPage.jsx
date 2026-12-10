import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LogIn, Briefcase, Mail, Lock, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getDashboardPathByRole } from '../components/ProtectedRoute';
import { AnimatedInput } from '../components/AnimatedInput';
import { AnimatedButton } from '../components/AnimatedButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { authIllustrationImg } from '../assets/images';
import { fadeUp, slideLeft } from '../utils/animations';

export const LoginPage = () => {
  const { login } = useAuth();
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email.trim() || !form.password) {
      setError('Email and password are required.');
      return;
    }

    setSubmitting(true);
    try {
      const user = await login({ email: form.email.trim(), password: form.password });
      showSuccess(`Welcome back, ${user.fullName}!`);
      navigate(getDashboardPathByRole(user.role), { replace: true });
    } catch (err) {
      const msg = err.message || 'Invalid email or password.';
      setError(msg);
      showError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-6xl items-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-12">
        {/* Left: Login Form */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6"
        >
          <div className="mx-auto w-full max-w-md">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#5145CD] to-[#8B5CF6] text-white shadow-sm">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
                  Sign in to HireFlow
                </h1>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Access your Applicant, Recruiter, or Admin workspace
                </p>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-[#EF4444] dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-300"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <AnimatedInput
                id="email"
                label="Email Address"
                type="email"
                icon={Mail}
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
              />

              <AnimatedInput
                id="password"
                label="Password"
                type="password"
                icon={Lock}
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Enter your password"
                rightElement={
                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-[#5145CD] hover:underline dark:text-indigo-400"
                  >
                    Forgot password?
                  </Link>
                }
              />

              <AnimatedButton type="submit" loading={submitting} className="w-full">
                {!submitting && <LogIn className="h-4 w-4" />}
                {submitting ? 'Signing in...' : 'Sign In'}
              </AnimatedButton>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="font-semibold text-[#5145CD] hover:underline dark:text-indigo-400">
                Create an account
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Right: Visual Panel */}
        <motion.div
          variants={slideLeft}
          initial="hidden"
          animate="visible"
          className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#111827] via-[#1E1B4B] to-[#5145CD] p-10 text-white lg:col-span-6 lg:flex"
        >
          <div className="animate-floatSlow pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-[#8B5CF6]/25 blur-3xl" />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-200 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Role-Secured Talent Workspace
            </span>
            <h2 className="mt-4 text-2xl font-bold leading-snug">
              Stay connected to every application, interview, and hiring milestone.
            </h2>
          </div>

          <div className="relative z-10 my-6 overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 shadow-xl backdrop-blur">
            <ImageWithFallback
              src={authIllustrationImg}
              alt="Young professionals collaborating in a modern tech office"
              className="aspect-[16/10] w-full rounded-xl object-cover"
            />
          </div>

          <div className="relative z-10 space-y-2 text-xs text-indigo-100">
            {[
              'Instant status tracking & interview notifications',
              'Dedicated recruiter pipeline & follow-up tools',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#22D3EE]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
