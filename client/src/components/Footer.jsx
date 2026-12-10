import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, ArrowUpRight, Globe, Mail, ShieldCheck } from 'lucide-react';
import { AnimatedModal } from './AnimatedModal';
import { AnimatedButton } from './AnimatedButton';

export const Footer = () => {
  const [legalModal, setLegalModal] = useState(null);

  return (
    <footer className="border-t border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="w-full px-4 py-12 sm:px-6 lg:px-10 2xl:px-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#5145CD] to-[#8B5CF6] text-white shadow-sm">
                <Briefcase className="h-4 w-4" />
              </div>
              <span className="text-base font-bold text-[#111827] dark:text-white">HireFlow</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
              Modern recruitment and internship portal connecting ambitious talent with forward-thinking teams.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <Link
                to="/contact"
                aria-label="Email HireFlow"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-[#5145CD] dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <Mail className="h-4 w-4" />
              </Link>
              <Link
                to="/jobs"
                aria-label="Explore HireFlow Opportunities"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-[#5145CD] dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <Globe className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                aria-label="Platform Security"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-[#5145CD] dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <ShieldCheck className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#111827] dark:text-white">
              Explore roles
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/jobs" className="transition hover:text-[#5145CD] dark:hover:text-indigo-400">
                  Careers &amp; Open Roles
                </Link>
              </li>
              <li>
                <Link to="/jobs?jobType=full-time" className="transition hover:text-[#5145CD] dark:hover:text-indigo-400">
                  Full-time roles
                </Link>
              </li>
              <li>
                <Link to="/jobs?jobType=internship" className="transition hover:text-[#5145CD] dark:hover:text-indigo-400">
                  Internships
                </Link>
              </li>
              <li>
                <Link to="/jobs?workMode=remote" className="transition hover:text-[#5145CD] dark:hover:text-indigo-400">
                  Remote opportunities
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#111827] dark:text-white">
              For applicants
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/register" className="transition hover:text-[#5145CD] dark:hover:text-indigo-400">
                  Create an account
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-[#5145CD] dark:hover:text-indigo-400">
                  Applicant sign in
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#111827] dark:text-white">
              For recruiters
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/register" className="transition hover:text-[#5145CD] dark:hover:text-indigo-400">
                  Join HireFlow
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-[#5145CD] dark:hover:text-indigo-400">
                  Recruiter sign in
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#111827] dark:text-white">
              Company &amp; Legal
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/about" className="transition hover:text-[#5145CD] dark:hover:text-indigo-400">
                  About HireFlow
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#5145CD] dark:hover:text-indigo-400">
                  Contact HireFlow
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('privacy')}
                  className="transition hover:text-[#5145CD] dark:hover:text-indigo-400"
                >
                  Privacy policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('terms')}
                  className="inline-flex items-center gap-1 transition hover:text-[#5145CD] dark:hover:text-indigo-400"
                >
                  Terms &amp; conditions
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © {new Date().getFullYear()} HireFlow Recruitment Platform. Built with React, Vite, Tailwind CSS, Express, and MongoDB.
        </div>
      </div>

      <AnimatedModal
        open={Boolean(legalModal)}
        onClose={() => setLegalModal(null)}
        title={legalModal === 'privacy' ? 'HireFlow Privacy Policy' : 'HireFlow Terms & Conditions'}
        subtitle="Last updated for the current HireFlow platform release"
      >
        {legalModal === 'privacy' ? (
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              HireFlow collects only the account, profile, resume link, and application details required to
              facilitate recruitment and internship workflows between applicants and verified recruiters.
            </p>
            <p>
              Authentication credentials are hashed server-side, access is governed by role-based JWT
              authorization, and users retain control over their profile information and submitted
              applications.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              Applicants agree to provide accurate educational, skill, and contact details when applying to
              openings. Recruiters agree to publish authentic roles and manage candidate data responsibly.
            </p>
            <p>
              Platform administrators reserve the right to moderate listings and suspend accounts that
              violate platform integrity or misuse recruitment communications.
            </p>
          </div>
        )}
        <div className="mt-6 flex justify-end">
          <AnimatedButton onClick={() => setLegalModal(null)}>Close</AnimatedButton>
        </div>
      </AnimatedModal>
    </footer>
  );
};
