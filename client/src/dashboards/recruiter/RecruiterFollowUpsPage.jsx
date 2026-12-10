import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Plus, Trash2, Check, RotateCcw } from 'lucide-react';
import { followUpService } from '../../services/followUpService';
import { applicationService } from '../../services/applicationService';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { ConfirmModal } from '../../components/ConfirmModal';
import { AnimatedModal } from '../../components/AnimatedModal';
import { AnimatedButton } from '../../components/AnimatedButton';
import { AnimatedInput } from '../../components/AnimatedInput';
import { AnimatedCard } from '../../components/AnimatedCard';
import { staggerContainer } from '../../utils/animations';

export const RecruiterFollowUpsPage = () => {
  const { showSuccess, showError } = useToast();
  const [followUps, setFollowUps] = useState([]);
  const [applications, setApplications] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState({ applicationId: '', title: '', description: '', dueDate: '' });
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadFollowUps = useCallback(async () => {
    setLoading(true);
    try {
      const [tasks, appRes] = await Promise.all([
        followUpService.getFollowUps({ status: statusFilter }),
        applicationService.getRecruiterApplications({ limit: 50 }),
      ]);
      setFollowUps(tasks);
      setApplications(appRes.applications);
    } catch (err) {
      showError(err.message || 'Failed to load follow-up tasks.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, showError]);

  useEffect(() => {
    loadFollowUps();
  }, [loadFollowUps]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await followUpService.createFollowUp(form);
      showSuccess('Follow-up task created.');
      setCreateOpen(false);
      setForm({ applicationId: '', title: '', description: '', dueDate: '' });
      loadFollowUps();
    } catch (err) {
      showError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleComplete = async (task) => {
    const nextStatus = task.completionStatus === 'completed' ? 'pending' : 'completed';
    try {
      await followUpService.updateFollowUp(task._id, { completionStatus: nextStatus });
      showSuccess(`Task marked as ${nextStatus}.`);
      loadFollowUps();
    } catch (err) {
      showError(err.message);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await followUpService.deleteFollowUp(deleteTarget._id);
      showSuccess('Follow-up task deleted.');
      setDeleteTarget(null);
      loadFollowUps();
    } catch (err) {
      showError(err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">Follow-up Tasks</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Track pending, completed, and overdue candidate follow-up actions.
          </p>
        </div>
        <AnimatedButton
          onClick={() => {
            setForm({
              applicationId: applications[0]?._id || '',
              title: '',
              description: '',
              dueDate: new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10),
            });
            setCreateOpen(true);
          }}
          disabled={applications.length === 0}
        >
          <Plus className="h-4 w-4" />
          New Follow-up
        </AnimatedButton>
      </div>

      <div className="card flex flex-wrap gap-2 p-3">
        {['all', 'pending', 'overdue', 'completed'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatusFilter(tab)}
            className={`rounded-xl px-4 py-1.5 text-xs font-semibold capitalize transition ${
              statusFilter === tab
                ? 'bg-gradient-to-r from-[#5145CD] to-[#8B5CF6] text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <SkeletonLoader count={4} variant="list" />
      ) : followUps.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title="No follow-up tasks"
          description="Create follow-up reminders to stay on top of candidate reviews and offers."
        />
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          {followUps.map((task) => {
            const isOverdue =
              task.completionStatus === 'pending' && new Date(task.dueDate) < new Date();
            return (
              <AnimatedCard
                key={task._id}
                stagger
                interactive={false}
                className={`flex flex-wrap items-center justify-between gap-4 p-4 ${
                  isOverdue ? 'border-rose-200 bg-rose-50/40 dark:border-rose-500/30 dark:bg-rose-950/20' : ''
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-[#111827] dark:text-white">{task.title}</h3>
                    <StatusBadge status={task.completionStatus} />
                    {isOverdue && (
                      <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-[#EF4444] dark:bg-rose-500/20">
                        Overdue
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Candidate: {task.applicantId?.fullName} · Job:{' '}
                    {task.applicationId?.jobId?.title || 'Role'} · Due{' '}
                    {new Date(task.dueDate).toLocaleDateString()}
                  </p>
                  {task.description && (
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{task.description}</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <AnimatedButton
                    variant="secondary"
                    size="sm"
                    onClick={() => handleToggleComplete(task)}
                  >
                    {task.completionStatus === 'completed' ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reopen
                      </>
                    ) : (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                        Complete
                      </>
                    )}
                  </AnimatedButton>
                  <AnimatedButton
                    variant="secondary"
                    size="sm"
                    onClick={() => setDeleteTarget(task)}
                    className="text-[#EF4444]"
                    aria-label="Delete follow-up"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </AnimatedButton>
                </div>
              </AnimatedCard>
            );
          })}
        </motion.div>
      )}

      <AnimatedModal
        open={createOpen}
        onClose={() => !saving && setCreateOpen(false)}
        title="Create Follow-up Task"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Application *
            </label>
            <select
              required
              className="input-field"
              value={form.applicationId}
              onChange={(e) => setForm({ ...form, applicationId: e.target.value })}
            >
              <option value="" disabled>
                Select a candidate application
              </option>
              {applications.map((app) => (
                <option key={app._id} value={app._id}>
                  {app.applicantId?.fullName} — {app.jobId?.title}
                </option>
              ))}
            </select>
          </div>
          <AnimatedInput
            id="new-fu-title"
            label="Title *"
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Check reference feedback"
          />
          <AnimatedInput
            id="new-fu-due"
            label="Due Date *"
            type="date"
            required
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />
          <AnimatedInput
            id="new-fu-desc"
            label="Description"
            as="textarea"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <div className="flex justify-end gap-3">
            <AnimatedButton variant="secondary" onClick={() => setCreateOpen(false)}>
              Cancel
            </AnimatedButton>
            <AnimatedButton type="submit" loading={saving}>
              {saving ? 'Saving...' : 'Create Task'}
            </AnimatedButton>
          </div>
        </form>
      </AnimatedModal>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Follow-up Task"
        message={`Delete "${deleteTarget?.title}"?`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
