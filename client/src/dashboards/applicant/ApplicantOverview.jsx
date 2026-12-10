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
import {
  FileText,
  Bookmark,
  Calendar,
  Bell,
  CheckCircle2,
  ArrowRight,
  Clock,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { analyticsService } from '../../services/analyticsService';
import { applicationService } from '../../services/applicationService';
import { interviewService } from '../../services/interviewService';
import { jobService } from '../../services/jobService';
import { notificationService } from '../../services/notificationService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { StatusBadge } from '../../components/StatusBadge';
import { AnimatedCounter } from '../../components/AnimatedCounter';
import { AnimatedCard } from '../../components/AnimatedCard';
import { CompanyAvatar } from '../../components/CompanyAvatar';
import { staggerContainer, staggerItem, fadeUp } from '../../utils/animations';

const CHART_COLORS = ['#5145CD', '#8B5CF6', '#06B6D4', '#16A34A', '#F59E0B', '#EF4444'];

export const ApplicantOverview = () => {
  const { user } = useAuth();
  const { showError } = useToast();
  const [analytics, setAnalytics] = useState(null);
  const [recentApps, setRecentApps] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadDashboard = async () => {
      try {
        const [statsRes, appRes, intRes, jobsRes, notifRes] = await Promise.allSettled([
          analyticsService.getApplicantAnalytics(),
          applicationService.getMyApplications({ limit: 5 }),
          interviewService.getInterviews(),
          jobService.getJobs({ jobType: 'internship', limit: 3, sort: 'newest' }),
          notificationService.getNotifications({ limit: 4 }),
        ]);

        if (!active) return;

        if (statsRes.status === 'fulfilled') setAnalytics(statsRes.value);
        else showError(statsRes.reason?.message || 'Failed to load dashboard overview.');

        if (appRes.status === 'fulfilled') setRecentApps(appRes.value?.applications || []);
        if (intRes.status === 'fulfilled') {
          setInterviews((intRes.value || []).filter((i) => i.status !== 'cancelled').slice(0, 4));
        }
        if (jobsRes.status === 'fulfilled') setRecommendedJobs(jobsRes.value?.jobs || []);
        if (notifRes.status === 'fulfilled') setNotifications(notifRes.value?.notifications || []);
      } catch (err) {
        if (active) showError(err.message || 'Failed to load dashboard overview.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadDashboard();
    return () => {
      active = false;
    };
  }, [showError]);

  const profileCompletion = useMemo(() => {
    const p = user?.profile || {};
    const checks = [
      user?.fullName,
      user?.phone,
      p.headline,
      p.location,
      (p.skills || []).length > 0 ? 'yes' : '',
      p.education,
      p.resumeUrl,
    ];
    const done = checks.filter((c) => String(c || '').trim().length > 0).length;
    return Math.round((done / checks.length) * 100);
  }, [user]);

  const chartData = useMemo(() => {
    const byStatus = analytics?.byStatus || {};
    return Object.entries(byStatus).map(([status, count]) => ({
      name: status,
      count,
    }));
  }, [analytics]);

  if (loading) {
    return (
      <div className="space-y-6">
        <SkeletonLoader count={5} variant="stats" />
        <SkeletonLoader count={3} variant="list" />
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Applications',
      value: analytics?.totalApplications ?? 0,
      icon: FileText,
      color: 'bg-indigo-50 text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300',
    },
    {
      label: 'Under Review',
      value: analytics?.byStatus?.['Under Review'] ?? 0,
      icon: Clock,
      color: 'bg-blue-50 text-[#2563EB] dark:bg-blue-500/20 dark:text-blue-300',
    },
    {
      label: 'Shortlisted / Active',
      value: analytics?.shortlistedCount ?? 0,
      icon: CheckCircle2,
      color: 'bg-emerald-50 text-[#16A34A] dark:bg-emerald-500/20 dark:text-emerald-300',
    },
    {
      label: 'Saved Jobs',
      value: analytics?.savedJobsCount ?? 0,
      icon: Bookmark,
      color: 'bg-amber-50 text-[#F59E0B] dark:bg-amber-500/20 dark:text-amber-300',
    },
    {
      label: 'Upcoming Interviews',
      value: analytics?.upcomingInterviews ?? 0,
      icon: Calendar,
      color: 'bg-violet-50 text-[#8B5CF6] dark:bg-violet-500/20 dark:text-violet-300',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome & Profile Completion Banner */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#111827] via-[#1E1B4B] to-[#5145CD] p-6 text-white shadow-soft sm:p-8"
      >
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-200">
            <Sparkles className="h-3.5 w-3.5" />
            Applicant Workspace
          </span>
          <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            Welcome back, {user?.fullName}
          </h1>
          <p className="mt-1.5 text-sm text-indigo-100">
            Track your active job applications, saved openings, and interview schedule.
          </p>

          <div className="mt-4 max-w-sm">
            <div className="mb-1 flex items-center justify-between text-xs font-semibold">
              <span className="text-indigo-200">Profile completion</span>
              <span>{profileCompletion}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${profileCompletion}%` }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#22D3EE] to-[#A5B4FC]"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {profileCompletion < 100 && (
            <Link
              to="/applicant/profile"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Complete Profile
            </Link>
          )}
          <Link
            to="/applicant/jobs"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#5145CD] shadow-md transition hover:-translate-y-0.5 hover:bg-indigo-50"
          >
            Browse Open Jobs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <AnimatedCard key={card.label} stagger className="p-5">
              <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${card.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-3 text-2xl font-extrabold text-[#111827] dark:text-white">
                <AnimatedCounter value={card.value} />
              </p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{card.label}</p>
            </AnimatedCard>
          );
        })}
      </motion.div>

      {/* Chart + Recent Applications */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="card p-6 lg:col-span-5">
          <h2 className="text-lg font-bold text-[#111827] dark:text-white">Application Status Breakdown</h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Live stage distribution across your submitted applications.
          </p>
          {chartData.length === 0 ? (
            <div className="flex h-60 items-center justify-center text-sm text-slate-500 dark:text-slate-400">
              Submit applications to visualize your progress chart.
            </div>
          ) : (
            <div className="mt-4 h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.5} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]} animationDuration={700}>
                    {chartData.map((entry, idx) => (
                      <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#111827] dark:text-white">Recent Applications</h2>
            <Link
              to="/applicant/applications"
              className="text-xs font-semibold text-[#5145CD] hover:underline dark:text-indigo-400"
            >
              View All
            </Link>
          </div>
          {recentApps.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              You have not applied to any jobs yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentApps.map((app) => (
                <div key={app._id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <CompanyAvatar name={app.jobId?.company || 'HF'} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#111827] dark:text-white">
                        {app.jobId?.title || 'Job Removed'}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {app.jobId?.company} · Applied {new Date(app.createdAt).toLocaleDateString()}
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

      {/* Upcoming Interviews + Notifications + Recommended Internships */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#111827] dark:text-white">Upcoming Interviews</h2>
            <Link
              to="/applicant/interviews"
              className="text-xs font-semibold text-[#5145CD] hover:underline dark:text-indigo-400"
            >
              Manage
            </Link>
          </div>
          {interviews.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No interviews scheduled yet.</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {interviews.map((item) => (
                <div key={item._id} className="py-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#111827] dark:text-white">
                      {item.jobId?.title}
                    </p>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {new Date(item.interviewDate).toLocaleDateString()} at {item.interviewTime} ·{' '}
                    <span className="capitalize">{item.interviewMode}</span>
                  </p>
                  <p className="mt-0.5 truncate text-xs font-medium text-[#5145CD] dark:text-indigo-400">
                    {item.meetingDetails}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#111827] dark:text-white">Recent Notifications</h2>
            <Link
              to="/applicant/notifications"
              className="text-xs font-semibold text-[#5145CD] hover:underline dark:text-indigo-400"
            >
              View All
            </Link>
          </div>
          {notifications.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No recent notifications.</p>
          ) : (
            <div className="space-y-3">
              {notifications.slice(0, 4).map((n) => (
                <div
                  key={n._id}
                  className="flex items-start gap-3 rounded-xl bg-[#F8FAFC] p-3 dark:bg-slate-800/60"
                >
                  <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#5145CD] dark:text-[#8B5CF6]" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-[#111827] dark:text-white">{n.title}</p>
                    <p className="truncate text-xs text-slate-600 dark:text-slate-400">{n.message}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recommended Internships */}
      {recommendedJobs.length > 0 && (
        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-[#5145CD] dark:text-[#8B5CF6]" />
              <h2 className="text-lg font-bold text-[#111827] dark:text-white">
                Recommended Internships
              </h2>
            </div>
            <Link
              to="/applicant/jobs?jobType=internship"
              className="text-xs font-semibold text-[#5145CD] hover:underline dark:text-indigo-400"
            >
              Browse Internships
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {recommendedJobs.map((job) => (
              <Link
                key={job._id}
                to={`/jobs/${job._id}`}
                className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white dark:border-slate-800 dark:bg-slate-800/60 dark:hover:bg-slate-800"
              >
                <div className="flex items-center gap-3">
                  <CompanyAvatar name={job.company} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#111827] dark:text-white">
                      {job.title}
                    </p>
                    <p className="truncate text-xs text-[#5145CD] dark:text-indigo-400">{job.company}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
                  {job.location} · {job.salaryOrStipend}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
