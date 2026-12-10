import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, KeyRound, Lock } from 'lucide-react';
import { authService } from '../services/authService';
import { useToast } from '../context/ToastContext';
import { AnimatedInput } from '../components/AnimatedInput';
import { AnimatedButton } from '../components/AnimatedButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { careerGrowthImg } from '../assets/images';
import { fadeUp, slideLeft } from '../utils/animations';

export const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();

  const [form, setForm] = useState({
    token: searchParams.get('token') || '',
    password: '',
    confirmPassword: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await authService.resetPassword({
        token: form.token.trim(),
        password: form.password,
      });
      showSuccess(res.message);
      navigate('/login');
    } catch (err) {
      const msg = err.message || 'Invalid or expired reset token.';
      setError(msg);
      showError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-5xl items-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#16A34A] dark:bg-emerald-500/20 dark:text-emerald-300">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">Reset Password</h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Enter your reset token and choose a strong new password.
              </p>
            </div>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-sm font-medium text-[#EF4444] dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-300"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <AnimatedInput
              id="reset-token"
              label="Reset Token"
              type="text"
              icon={KeyRound}
              required
              value={form.token}
              onChange={(e) => setForm({ ...form, token: e.target.value })}
              placeholder="Paste reset token"
            />
            <AnimatedInput
              id="new-password"
              label="New Password"
              type="password"
              icon={Lock}
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Min 8 chars, Aa1"
            />
            <AnimatedInput
              id="confirm-new-password"
              label="Confirm New Password"
              type="password"
              icon={Lock}
              required
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              placeholder="Repeat new password"
            />
            <AnimatedButton type="submit" loading={submitting} className="w-full">
              {submitting ? 'Updating...' : 'Reset Password'}
            </AnimatedButton>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
            <Link to="/login" className="font-semibold text-[#5145CD] hover:underline dark:text-indigo-400">
              Return to Sign In
            </Link>
          </p>
        </motion.div>

        <motion.div
          variants={slideLeft}
          initial="hidden"
          animate="visible"
          className="hidden flex-col justify-center bg-gradient-to-br from-[#F8FAFC] to-[#EEF2FF] p-8 dark:from-slate-800 dark:to-slate-900 lg:col-span-6 lg:flex"
        >
          <ImageWithFallback
            src={careerGrowthImg}
            alt="HireFlow security illustration"
            className="w-full rounded-2xl object-contain"
          />
          <p className="mt-4 text-center text-xs font-medium text-slate-600 dark:text-slate-400">
            Your new password is encrypted with bcrypt before storage.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
