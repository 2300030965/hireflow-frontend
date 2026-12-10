import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { KeyRound, Mail, ArrowRight } from 'lucide-react';
import { authService } from '../services/authService';
import { useToast } from '../context/ToastContext';
import { AnimatedInput } from '../components/AnimatedInput';
import { AnimatedButton } from '../components/AnimatedButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { careerGrowthImg } from '../assets/images';
import { fadeUp, slideLeft } from '../utils/animations';

export const ForgotPasswordPage = () => {
  const { showSuccess, showError } = useToast();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await authService.forgotPassword(email.trim());
      setResult(res);
      showSuccess(res.message);
    } catch (err) {
      showError(err.message || 'Unable to process reset request.');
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
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">Forgot Password</h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Enter your email to generate a secure password reset token.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <AnimatedInput
              id="forgot-email"
              label="Email Address"
              type="email"
              icon={Mail}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
            <AnimatedButton type="submit" loading={submitting} className="w-full">
              {submitting ? 'Sending...' : 'Request Password Reset'}
            </AnimatedButton>
          </form>

          {result && (
            <div className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-xs text-indigo-900 dark:border-indigo-500/30 dark:bg-indigo-950/50 dark:text-indigo-100">
              <p className="font-semibold">{result.message}</p>
              {result.data?.resetToken && (
                <div className="mt-2">
                  <p className="font-semibold">Development Reset Token:</p>
                  <code className="mt-1 block break-all rounded-lg bg-white p-2 text-[11px] text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                    {result.data.resetToken}
                  </code>
                  <Link
                    to={`/reset-password?token=${encodeURIComponent(result.data.resetToken)}`}
                    className="mt-2.5 inline-flex items-center gap-1 font-semibold text-[#5145CD] underline dark:text-indigo-300"
                  >
                    Proceed to Reset Password
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          )}

          <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
            Remembered it?{' '}
            <Link to="/login" className="font-semibold text-[#5145CD] hover:underline dark:text-indigo-400">
              Back to Sign In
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
            alt="HireFlow account recovery illustration"
            className="w-full rounded-2xl object-contain"
          />
          <p className="mt-4 text-center text-xs font-medium text-slate-600 dark:text-slate-400">
            Secure token-verified account recovery powered by Express &amp; MongoDB.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
