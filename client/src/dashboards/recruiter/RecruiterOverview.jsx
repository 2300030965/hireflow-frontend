import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';
import { Briefcase, Users, Calendar, CheckSquare, AlertTriangle, Plus, Sparkles } from 'lucide-react';
import { analyticsService } from '../../services/analyticsService';
import { applicationService } from '../../services/applicationService';
import { interviewService } from '../../services/interviewService';
import { jobService } from '../../services/jobService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { StatusBadge } from '../../components/StatusBadge';
import { AnimatedCounter } from '../../components/AnimatedCounter';
import { AnimatedCard } from '../../components/AnimatedCard';
import { CompanyAvatar } from '../../components/CompanyAvatar';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { recruiterSceneImg } from '../../assets/images';
import { staggerContainer, fadeUp } from '../../utils/animations';

const FUNNEL_COLORS = ['#5145CD', '#2563EB', '#8B5CF6', '#F59E0B', '#16A34A', '#EF4444'];

export const RecruiterOverview = () => {
  const { user } = useAuth();
  const { showError } = useToast();
  const [analytics, setAnalytics] = useState(null);
  const [recentApps, setRecentApps] = useState([]);
  const [upcomingInterviews, setUpcomingInterviews] = useState([]);
  const [topJobs, setTopJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      try {
        const [statsRes, appRes, intRes, jobsRes] = await Promise.allSettled([
          analyticsService.getRecruiterAnalytics(),
          applicationService.getRecruiterApplications({ limit: 6 }),
          interviewService.getInterviews({ status: 'scheduled' }),
          jobService.getJobs({ mine: 'true', limit: 4 }),
        ]);
        if (!active) return;

        if (statsRes.status === 'fulfilled') setAnalytics(statsRes.value);
        else showError(statsRes.reason?.message || 'Failed to load recruiter dashboard.');

        if (appRes.status === 'fulfilled') setRecentApps(appRes.value?.applications || []);
        if (intRes.status === 'fulfilled') setUpcomingInterviews((intRes.value || []).slice(0, 4));
        if (jobsRes.status === 'fulfilled') setTopJobs(jobsRes.value?.jobs || []);
      } catch (err) {
        if (active) showError(err.message || 'Failed to load recruiter dashboard.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadData();
    return () => {
      active = false;
    };
  }, [showError]);

  const funnelData = useMemo(() => {
    const byStatus = analytics?.byStatus || {};
    return Object.entries(byStatus).map(([stage, count]) => ({
      stage,
      count,
    }));
  }, [analytics]);

  if (loading) {
    return (
      <div className="space-y-6">
        <SkeletonLoader count={6} variant="stats" />
        <SkeletonLoader count={3} variant="list" />
      </div>
    );
  }

  const cards = [
    {
      label: 'Total Job Postings',
      value: analytics?.totalJobs ?? 0,
      icon: Briefcase,
      color: 'bg-indigo-50 text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300',
    },
    {
      label: 'Open Positions',
      value: analytics?.openJobs ?? 0,
      icon: Briefcase,
      color: 'bg-emerald-50 text-[#16A34A] dark:bg-emerald-500/20 dark:text-emerald-300',
    },
    {
      label: 'Total Candidates',
      value: analytics?.totalApplications ?? 0,
      icon: Users,
      color: 'bg-blue-50 text-[#2563EB] dark:bg-blue-500/20 dark:text-blue-300',
    },
    {
      label: 'Scheduled Interviews',
      value: analytics?.scheduledInterviews ?? 0,
      icon: Calendar,
      color: 'bg-violet-50 text-[#8B5CF6] dark:bg-violet-500/20 dark:text-violet-300',
    },
    {
      label: 'Pending Follow-ups',
      value: analytics?.pendingFollowUps ?? 0,
      icon: CheckSquare,
      color: 'bg-amber-50 text-[#F59E0B] dark:bg-amber-500/20 dark:text-amber-300',
    },
    {
      label: 'Overdue Follow-ups',
      value: analytics?.overdueFollowUps ?? 0,
      icon: AlertTriangle,
      color: 'bg-rose-50 text-[#EF4444] dark:bg-rose-500/20 dark:text-rose-300',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="card grid items-center gap-6 overflow-hidden bg-gradient-to-r from-[#111827] via-[#1E1B4B] to-[#5145CD] p-6 text-white lg:grid-cols-12 sm:p-8"
      >
        <div className="lg:col-span-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-200">
            <Sparkles className="h-3.5 w-3.5" />
            Recruiter Workspace
          </span>
          <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">Recruiter Overview</h1>
          <p className="mt-1.5 text-sm text-indigo-100">
            Welcome, {user?.fullName}
            {user?.profile?.companyName ? ` (${user.profile.companyName})` : ''}. Manage active openings,
            review candidates, and track upcoming interviews.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/recruiter/jobs"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#5145CD] shadow-md transition hover:-translate-y-0.5 hover:bg-indigo-50"
            >
              <Plus className="h-4 w-4" />
              Post New Job
            </Link>
            <Link
              to="/recruiter/applications"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Review Candidates
            </Link>
          </div>
        </div>
        <div className="hidden lg:col-span-4 lg:block">
          <ImageWithFallback
            src={recruiterSceneImg}
            alt="Recruiter pipeline overview"
            className="h-40 w-full rounded-2xl object-contain"
          />
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <AnimatedCard key={c.label} stagger className="flex items-center gap-4 p-5">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${c.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#111827] dark:text-white">
                  <AnimatedCounter value={c.value} />
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{c.label}</p>
              </div>
            </AnimatedCard>
          );
        })}
      </motion.div>

      {/* Pipeline Funnel Chart + Recent Candidate Applications */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="card p-6 lg:col-span-5">
          <h2 className="text-lg font-bold text-[#111827] dark:text-white">Recruitment Funnel</h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Candidates across hiring stages from your active postings.
          </p>
          {funnelData.length === 0 ? (
            <div className="flex h-60 items-center justify-center text-sm text-slate-500 dark:text-slate-400">
              Pipeline metrics will appear once applications arrive.
            </div>
          ) : (
            <div className="mt-4 h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnelData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.5} />
                  <XAxis dataKey="stage" tick={{ fontSize: 10 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]} animationDuration={700}>
                    {funnelData.map((entry, idx) => (
                      <Cell key={entry.stage} fill={FUNNEL_COLORS[idx % FUNNEL_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#111827] dark:text-white">
              Recent Candidate Applications
            </h2>
            <Link
              to="/recruiter/applications"
              className="text-xs font-semibold text-[#5145CD] hover:underline dark:text-indigo-400"
            >
              Review All
            </Link>
          </div>
          {recentApps.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No applications received yet.</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentApps.map((app) => (
                <div key={app._id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <CompanyAvatar name={app.applicantId?.fullName || 'Candidate'} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#111827] dark:text-white">
                        {app.applicantId?.fullName}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        Applied for {app.jobId?.title} · {new Date(app.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Job Performance & Upcoming Interviews */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#111827] dark:text-white">Job Performance</h2>
            <Link
              to="/recruiter/jobs"
              className="text-xs font-semibold text-[#5145CD] hover:underline dark:text-indigo-400"
            >
              Manage Jobs
            </Link>
          </div>
          {topJobs.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No job postings created yet.</p>
          ) : (
            <div className="space-y-3">
              {topJobs.map((job) => (
                <div
                  key={job._id}
                  className="flex items-center justify-between rounded-xl bg-[#F8FAFC] p-3.5 dark:bg-slate-800/60"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#111827] dark:text-white">
                      {job.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {job.location} · <span className="capitalize">{job.jobType}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-bold text-[#5145CD] dark:text-indigo-300">
                      {job.applicantsCount || 0} applicants
                    </span>
                    <StatusBadge status={job.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#111827] dark:text-white">Upcoming Interviews</h2>
            <Link
              to="/recruiter/interviews"
              className="text-xs font-semibold text-[#5145CD] hover:underline dark:text-indigo-400"
            >
              Schedule View
            </Link>
          </div>
          {upcomingInterviews.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No scheduled interviews at the moment.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {upcomingInterviews.map((intItem) => (
                <div key={intItem._id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#111827] dark:text-white">
                      {intItem.applicantId?.fullName}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {intItem.jobId?.title} · {new Date(intItem.interviewDate).toLocaleDateString()} at{' '}
                      {intItem.interviewTime}
                    </p>
                  </div>
                  <StatusBadge status={intItem.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
