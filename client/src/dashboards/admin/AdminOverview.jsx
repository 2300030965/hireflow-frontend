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
  PieChart,
  Pie,
} from 'recharts';
import {
  Users,
  Briefcase,
  FileText,
  Calendar,
  UserCheck,
  ShieldAlert,
  Activity,
} from 'lucide-react';
import { adminService } from '../../services/adminService';
import { analyticsService } from '../../services/analyticsService';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { AnimatedCounter } from '../../components/AnimatedCounter';
import { AnimatedCard } from '../../components/AnimatedCard';
import { staggerContainer, fadeUp } from '../../utils/animations';

const CHART_COLORS = ['#5145CD', '#8B5CF6', '#06B6D4', '#16A34A', '#F59E0B', '#EF4444'];

export const AdminOverview = () => {
  const { showError } = useToast();
  const [dashboard, setDashboard] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadAdmin = async () => {
      try {
        const [dashData, analyticsData] = await Promise.all([
          adminService.getDashboard(),
          analyticsService.getAdminAnalytics(),
        ]);
        if (!active) return;
        setDashboard(dashData);
        setAnalytics(analyticsData);
      } catch (err) {
        if (active) showError(err.message || 'Failed to load admin dashboard.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadAdmin();
    return () => {
      active = false;
    };
  }, [showError]);

  const jobsTypeData = useMemo(
    () =>
      Object.entries(analytics?.jobsByType || {}).map(([name, count]) => ({
        name,
        count,
      })),
    [analytics]
  );

  const usersRoleData = useMemo(
    () =>
      Object.entries(analytics?.usersByRole || {}).map(([name, value]) => ({
        name,
        value,
      })),
    [analytics]
  );

  const appStatusData = useMemo(
    () =>
      Object.entries(analytics?.applicationsByStatus || {}).map(([name, count]) => ({
        name,
        count,
      })),
    [analytics]
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <SkeletonLoader count={6} variant="stats" />
        <SkeletonLoader count={3} variant="list" />
      </div>
    );
  }

  const stats = dashboard?.stats || {};
  const statCards = [
    {
      label: 'Total Users',
      value: stats.totalUsers ?? 0,
      icon: Users,
      color: 'bg-indigo-50 text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300',
    },
    {
      label: 'Applicants',
      value: stats.totalApplicants ?? 0,
      icon: UserCheck,
      color: 'bg-blue-50 text-[#2563EB] dark:bg-blue-500/20 dark:text-blue-300',
    },
    {
      label: 'Recruiters',
      value: stats.totalRecruiters ?? 0,
      icon: Users,
      color: 'bg-violet-50 text-[#8B5CF6] dark:bg-violet-500/20 dark:text-violet-300',
    },
    {
      label: 'Active Accounts',
      value: stats.activeUsers ?? 0,
      icon: Activity,
      color: 'bg-cyan-50 text-[#06B6D4] dark:bg-cyan-500/20 dark:text-cyan-300',
    },
    {
      label: 'Active / Total Jobs',
      value: stats.openJobs ?? stats.totalJobs ?? 0,
      icon: Briefcase,
      color: 'bg-emerald-50 text-[#16A34A] dark:bg-emerald-500/20 dark:text-emerald-300',
    },
    {
      label: 'Total Applications',
      value: stats.totalApplications ?? 0,
      icon: FileText,
      color: 'bg-amber-50 text-[#F59E0B] dark:bg-amber-500/20 dark:text-amber-300',
    },
    {
      label: 'Total Interviews',
      value: stats.totalInterviews ?? 0,
      icon: Calendar,
      color: 'bg-rose-50 text-[#EF4444] dark:bg-rose-500/20 dark:text-rose-300',
    },
  ];

  return (
    <div className="space-y-8">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="rounded-3xl bg-gradient-to-r from-[#111827] via-[#1E1B4B] to-[#5145CD] p-6 text-white shadow-soft sm:p-8"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-200">
          <ShieldAlert className="h-3.5 w-3.5" />
          Platform Governance
        </span>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">Administrator System Overview</h1>
        <p className="mt-1.5 text-sm text-indigo-100">
          Real-time metrics across users, job postings, applications, and immutable audit activity.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {statCards.map((c) => {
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

      {/* Analytics Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6">
          <h2 className="text-base font-bold text-[#111827] dark:text-white">
            User Role Distribution
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Accounts by platform role
          </p>
          {usersRoleData.length === 0 ? (
            <p className="mt-8 text-sm text-slate-500">No users recorded yet.</p>
          ) : (
            <div className="mt-4 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={usersRoleData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={78}
                    paddingAngle={4}
                  >
                    {usersRoleData.map((entry, idx) => (
                      <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card p-6">
          <h2 className="text-base font-bold text-[#111827] dark:text-white">
            Jobs by Employment Type
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Breakdown of active &amp; archived postings
          </p>
          {jobsTypeData.length === 0 ? (
            <p className="mt-8 text-sm text-slate-500">No job postings recorded yet.</p>
          ) : (
            <div className="mt-4 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={jobsTypeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.5} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                    {jobsTypeData.map((entry, idx) => (
                      <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card p-6">
          <h2 className="text-base font-bold text-[#111827] dark:text-white">
            Application Analytics
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Platform-wide application pipeline
          </p>
          {appStatusData.length === 0 ? (
            <p className="mt-8 text-sm text-slate-500">No applications recorded yet.</p>
          ) : (
            <div className="mt-4 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={appStatusData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.5} />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                    {appStatusData.map((entry, idx) => (
                      <Cell key={entry.name} fill={CHART_COLORS[(idx + 2) % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Recent Admin Audit Logs */}
      <div className="card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#111827] dark:text-white">
            Recent Admin Audit Logs
          </h2>
          <Link
            to="/admin/logs"
            className="text-xs font-semibold text-[#5145CD] hover:underline dark:text-indigo-400"
          >
            View Full Log
          </Link>
        </div>
        {!dashboard?.recentLogs?.length ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No administrative actions recorded yet.
          </p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {dashboard.recentLogs.map((log) => (
              <div
                key={log._id}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#5145CD] dark:text-[#8B5CF6]" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-[#111827] dark:text-white">{log.action}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{log.description}</p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    By {log.adminId?.fullName} · {new Date(log.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
