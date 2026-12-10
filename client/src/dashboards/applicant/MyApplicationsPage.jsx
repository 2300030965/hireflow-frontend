import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Search, Edit3, Trash2, ExternalLink } from 'lucide-react';
import { applicationService } from '../../services/applicationService';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { Pagination } from '../../components/Pagination';
import { ConfirmModal } from '../../components/ConfirmModal';
import { AnimatedModal } from '../../components/AnimatedModal';
import { AnimatedInput } from '../../components/AnimatedInput';
import { AnimatedButton } from '../../components/AnimatedButton';
import { AnimatedCard } from '../../components/AnimatedCard';
import { CompanyAvatar } from '../../components/CompanyAvatar';
import { staggerContainer } from '../../utils/animations';

const STATUS_OPTIONS = [
  'all',
  'Submitted',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Selected',
  'Rejected',
  'Withdrawn',
];

export const MyApplicationsPage = () => {
  const { showSuccess, showError } = useToast();
  const [applications, setApplications] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const [editingApp, setEditingApp] = useState(null);
  const [editForm, setEditForm] = useState({ resumeUrl: '', portfolioUrl: '', coverLetter: '' });
  const [saving, setSaving] = useState(false);

  const [withdrawTarget, setWithdrawTarget] = useState(null);
  const [withdrawing, setWithdrawing] = useState(false);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    try {
      const res = await applicationService.getMyApplications({ status, search, page, limit: 8 });
      setApplications(res.applications);
      setMeta(res.meta);
    } catch (err) {
      showError(err.message || 'Failed to load applications.');
    } finally {
      setLoading(false);
    }
  }, [status, search, page, showError]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const openEditModal = (app) => {
    setEditingApp(app);
    setEditForm({
      resumeUrl: app.resumeInfo?.resumeUrl || '',
      portfolioUrl: app.resumeInfo?.portfolioUrl || '',
      coverLetter: app.coverLetter || '',
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editForm.resumeUrl.trim()) {
      showError('Resume URL cannot be empty.');
      return;
    }
    setSaving(true);
    try {
      await applicationService.updateApplication(editingApp._id, {
        resumeInfo: {
          resumeUrl: editForm.resumeUrl.trim(),
          resumeName: editingApp.resumeInfo?.resumeName || 'Resume',
          portfolioUrl: editForm.portfolioUrl.trim(),
        },
        coverLetter: editForm.coverLetter.trim(),
      });
      showSuccess('Application updated successfully.');
      setEditingApp(null);
      loadApplications();
    } catch (err) {
      showError(err.message || 'Failed to update application.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmWithdraw = async () => {
    if (!withdrawTarget) return;
    setWithdrawing(true);
    try {
      await applicationService.withdrawApplication(withdrawTarget._id);
      showSuccess('Application withdrawn.');
      setWithdrawTarget(null);
      loadApplications();
    } catch (err) {
      showError(err.message || 'Could not withdraw application.');
    } finally {
      setWithdrawing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">My Applications</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Track status updates, edit eligible submissions, or withdraw applications.
          </p>
        </div>
        <Link to="/applicant/jobs" className="btn-primary">
          Find More Jobs
        </Link>
      </div>

      <div className="card flex flex-wrap gap-3 p-4">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            className="input-field pl-10"
            placeholder="Search by job title, company, or location..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <select
          className="input-field w-full sm:w-56"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt === 'all' ? 'All Statuses' : opt}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <SkeletonLoader count={4} variant="list" />
      ) : applications.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No applications found"
          description="Apply to open jobs or internships to track your progress here."
          action={
            <Link to="/applicant/jobs" className="btn-primary">
              Browse Jobs
            </Link>
          }
        />
      ) : (
        <>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {applications.map((app) => {
              const canEdit = ['Submitted', 'Under Review'].includes(app.status);
              const canWithdraw = app.status !== 'Withdrawn';
              return (
                <AnimatedCard key={app._id} stagger interactive={false} className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <CompanyAvatar name={app.jobId?.company || 'HF'} size="md" />
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg font-bold text-[#111827] dark:text-white">
                            {app.jobId?.title || 'Job Listing'}
                          </h3>
                          <StatusBadge status={app.status} />
                        </div>
                        <p className="mt-1 text-sm font-medium text-[#5145CD] dark:text-indigo-400">
                          {app.jobId?.company} · {app.jobId?.location}
                        </p>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          Applied on {new Date(app.createdAt).toLocaleDateString()} · Last updated{' '}
                          {new Date(app.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {app.jobId?._id && (
                        <Link to={`/jobs/${app.jobId._id}`} className="btn-secondary px-3 py-1.5 text-xs">
                          <ExternalLink className="h-3.5 w-3.5" />
                          Job Info
                        </Link>
                      )}
                      {canEdit && (
                        <AnimatedButton
                          variant="secondary"
                          size="sm"
                          onClick={() => openEditModal(app)}
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </AnimatedButton>
                      )}
                      {canWithdraw && (
                        <AnimatedButton
                          variant="secondary"
                          size="sm"
                          onClick={() => setWithdrawTarget(app)}
                          className="text-[#EF4444]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Withdraw
                        </AnimatedButton>
                      )}
                    </div>
                  </div>

                  {app.recruiterNotes && (
                    <div className="mt-3 rounded-xl bg-[#F8FAFC] p-3 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      <span className="font-semibold">Recruiter Feedback:</span> {app.recruiterNotes}
                    </div>
                  )}

                  {app.statusHistory?.length > 0 && (
                    <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Status Timeline
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {app.statusHistory.map((h, i) => (
                          <span
                            key={i}
                            className="rounded-lg bg-[#F1F5F9] px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {h.status} ({new Date(h.changedAt).toLocaleDateString()})
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </AnimatedCard>
              );
            })}
          </motion.div>
          <Pagination page={meta.page} totalPages={meta.totalPages} total={meta.total} onPageChange={setPage} />
        </>
      )}

      <AnimatedModal
        open={Boolean(editingApp)}
        onClose={() => !saving && setEditingApp(null)}
        title="Edit Application Details"
        subtitle={editingApp?.jobId?.title}
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <AnimatedInput
            id="edit-resume-url"
            label="Resume URL *"
            type="text"
            required
            value={editForm.resumeUrl}
            onChange={(e) => setEditForm({ ...editForm, resumeUrl: e.target.value })}
          />
          <AnimatedInput
            id="edit-portfolio-url"
            label="Portfolio URL"
            type="text"
            value={editForm.portfolioUrl}
            onChange={(e) => setEditForm({ ...editForm, portfolioUrl: e.target.value })}
          />
          <AnimatedInput
            id="edit-cover-letter"
            label="Cover Letter"
            as="textarea"
            rows={4}
            value={editForm.coverLetter}
            onChange={(e) => setEditForm({ ...editForm, coverLetter: e.target.value })}
          />
          <div className="flex justify-end gap-3">
            <AnimatedButton variant="secondary" onClick={() => setEditingApp(null)} disabled={saving}>
              Cancel
            </AnimatedButton>
            <AnimatedButton type="submit" loading={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </AnimatedButton>
          </div>
        </form>
      </AnimatedModal>

      <ConfirmModal
        open={Boolean(withdrawTarget)}
        title="Withdraw Application"
        message={`Are you sure you want to withdraw your application for "${withdrawTarget?.jobId?.title}"?`}
        confirmLabel="Withdraw"
        loading={withdrawing}
        onConfirm={handleConfirmWithdraw}
        onCancel={() => setWithdrawTarget(null)}
      />
    </div>
  );
};
