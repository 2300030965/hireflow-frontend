import { useCallback, useEffect, useState } from 'react';
import { ClipboardList } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { Pagination } from '../../components/Pagination';

export const AdminApplicationsPage = () => {
  const { showError } = useToast();
  const [applications, setApplications] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadApps = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.getApplications({ status, page, limit: 12 });
      setApplications(res.applications);
      setMeta(res.meta);
    } catch (err) {
      showError(err.message || 'Failed to load applications.');
    } finally {
      setLoading(false);
    }
  }, [status, page, showError]);

  useEffect(() => {
    loadApps();
  }, [loadApps]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
            Application Activity
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Monitor applications submitted across HireFlow.
          </p>
        </div>
        <select
          className="input-field w-52"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">All Statuses</option>
          <option value="Submitted">Submitted</option>
          <option value="Under Review">Under Review</option>
          <option value="Shortlisted">Shortlisted</option>
          <option value="Interview Scheduled">Interview Scheduled</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
          <option value="Withdrawn">Withdrawn</option>
        </select>
      </div>

      {loading ? (
        <SkeletonLoader count={5} variant="list" />
      ) : applications.length === 0 ? (
        <EmptyState icon={ClipboardList} title="No applications found" />
      ) : (
        <>
          <div className="card hidden overflow-x-auto md:block">
            <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
              <thead className="bg-[#F8FAFC] text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3.5">Applicant</th>
                  <th className="px-4 py-3.5">Job &amp; Company</th>
                  <th className="px-4 py-3.5">Recruiter</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Applied Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
                {applications.map((app) => (
                  <tr
                    key={app._id}
                    className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#111827] dark:text-white">
                        {app.applicantId?.fullName}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {app.applicantId?.email}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-[#111827] dark:text-white">{app.jobId?.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{app.jobId?.company}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 dark:text-slate-300">
                      {app.recruiterId?.fullName}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-500 dark:text-slate-400">
                      {new Date(app.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {applications.map((app) => (
              <div key={app._id} className="card space-y-2 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-[#111827] dark:text-white">
                      {app.applicantId?.fullName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {app.jobId?.title} · {app.jobId?.company}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Recruiter: {app.recruiterId?.fullName} · {new Date(app.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>

          <Pagination page={meta.page} totalPages={meta.totalPages} total={meta.total} onPageChange={setPage} />
        </>
      )}
    </div>
  );
};
