import { useCallback, useEffect, useState } from 'react';
import { Briefcase, Search } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { Pagination } from '../../components/Pagination';
import { AnimatedButton } from '../../components/AnimatedButton';
import { CompanyAvatar } from '../../components/CompanyAvatar';

export const AdminJobsPage = () => {
  const { showSuccess, showError } = useToast();
  const [jobs, setJobs] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [filters, setFilters] = useState({ status: 'all', jobType: 'all', search: '', page: 1 });
  const [loading, setLoading] = useState(true);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.getJobs({ ...filters, limit: 10 });
      setJobs(res.jobs);
      setMeta(res.meta);
    } catch (err) {
      showError(err.message || 'Failed to load jobs.');
    } finally {
      setLoading(false);
    }
  }, [filters, showError]);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const handleToggleJobStatus = async (job) => {
    const nextStatus = job.status === 'open' ? 'closed' : 'open';
    try {
      await adminService.updateJobStatus(job._id, nextStatus);
      showSuccess(`Job "${job.title}" marked as ${nextStatus}.`);
      loadJobs();
    } catch (err) {
      showError(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
          Job Posting Moderation
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Review, open, or close job postings across all recruiters.
        </p>
      </div>

      <div className="card grid gap-3 p-4 md:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            className="input-field pl-10"
            placeholder="Search job title or company..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
          />
        </div>
        <select
          className="input-field"
          value={filters.jobType}
          onChange={(e) => setFilters({ ...filters, jobType: e.target.value, page: 1 })}
        >
          <option value="all">All Types</option>
          <option value="full-time">Full-Time</option>
          <option value="internship">Internship</option>
          <option value="part-time">Part-Time</option>
          <option value="contract">Contract</option>
        </select>
        <select
          className="input-field"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}
        >
          <option value="all">All Statuses</option>
          <option value="open">Open</option>
          <option value="closed">Closed</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      {loading ? (
        <SkeletonLoader count={5} variant="list" />
      ) : jobs.length === 0 ? (
        <EmptyState icon={Briefcase} title="No job postings found" />
      ) : (
        <>
          <div className="card hidden overflow-x-auto md:block">
            <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
              <thead className="bg-[#F8FAFC] text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3.5">Job</th>
                  <th className="px-4 py-3.5">Recruiter</th>
                  <th className="px-4 py-3.5">Type</th>
                  <th className="px-4 py-3.5">Applicants</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
                {jobs.map((job) => (
                  <tr
                    key={job._id}
                    className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <CompanyAvatar name={job.company} size="sm" />
                        <div>
                          <p className="font-semibold text-[#111827] dark:text-white">{job.title}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {job.company} · {job.location}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 dark:text-slate-300">
                      {job.recruiterId?.fullName}
                    </td>
                    <td className="px-4 py-3.5 capitalize text-slate-700 dark:text-slate-300">
                      {job.jobType}
                    </td>
                    <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">
                      {job.applicantsCount || 0}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={job.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <AnimatedButton
                        variant="secondary"
                        size="sm"
                        onClick={() => handleToggleJobStatus(job)}
                      >
                        {job.status === 'open' ? 'Close Job' : 'Reopen Job'}
                      </AnimatedButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {jobs.map((job) => (
              <div key={job._id} className="card space-y-3 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-[#111827] dark:text-white">{job.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <StatusBadge status={job.status} />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="capitalize">
                    {job.jobType} · {job.applicantsCount || 0} applicants
                  </span>
                  <AnimatedButton
                    variant="secondary"
                    size="sm"
                    onClick={() => handleToggleJobStatus(job)}
                  >
                    {job.status === 'open' ? 'Close Job' : 'Reopen Job'}
                  </AnimatedButton>
                </div>
              </div>
            ))}
          </div>

          <Pagination
            page={meta.page}
            totalPages={meta.totalPages}
            total={meta.total}
            onPageChange={(next) => setFilters((prev) => ({ ...prev, page: next }))}
          />
        </>
      )}
    </div>
  );
};
