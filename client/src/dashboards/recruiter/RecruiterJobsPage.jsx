import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit3, Trash2, Lock, Unlock, Briefcase } from 'lucide-react';
import { jobService } from '../../services/jobService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { ConfirmModal } from '../../components/ConfirmModal';
import { Pagination } from '../../components/Pagination';
import { AnimatedModal } from '../../components/AnimatedModal';
import { AnimatedButton } from '../../components/AnimatedButton';
import { AnimatedInput } from '../../components/AnimatedInput';
import { AnimatedCard } from '../../components/AnimatedCard';
import { CompanyAvatar } from '../../components/CompanyAvatar';
import { staggerContainer } from '../../utils/animations';

const EMPTY_JOB_FORM = {
  title: '',
  company: '',
  description: '',
  requirementsText: '',
  skillsText: '',
  location: '',
  workMode: 'hybrid',
  jobType: 'full-time',
  salaryOrStipend: '',
  experience: '0-2 years',
  applicationDeadline: '',
  status: 'open',
};

export const RecruiterJobsPage = () => {
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();

  const [jobs, setJobs] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [form, setForm] = useState(EMPTY_JOB_FORM);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await jobService.getJobs({ mine: 'true', status: statusFilter, page, limit: 8 });
      setJobs(res.jobs);
      setMeta(res.meta);
    } catch (err) {
      showError(err.message || 'Failed to load your job postings.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, page, showError]);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const openCreateModal = () => {
    setEditingJob(null);
    setForm({
      ...EMPTY_JOB_FORM,
      company: user?.profile?.companyName || '',
      applicationDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    });
    setModalOpen(true);
  };

  const openEditModal = (job) => {
    setEditingJob(job);
    setForm({
      title: job.title,
      company: job.company,
      description: job.description,
      requirementsText: (job.requirements || []).join('\n'),
      skillsText: (job.skills || []).join(', '),
      location: job.location,
      workMode: job.workMode,
      jobType: job.jobType,
      salaryOrStipend: job.salaryOrStipend,
      experience: job.experience,
      applicationDeadline: job.applicationDeadline ? job.applicationDeadline.slice(0, 10) : '',
      status: job.status,
    });
    setModalOpen(true);
  };

  const handleSaveJob = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        company: form.company.trim(),
        description: form.description.trim(),
        requirements: form.requirementsText
          .split('\n')
          .map((r) => r.trim())
          .filter(Boolean),
        skills: form.skillsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        location: form.location.trim(),
        workMode: form.workMode,
        jobType: form.jobType,
        salaryOrStipend: form.salaryOrStipend.trim(),
        experience: form.experience.trim(),
        applicationDeadline: form.applicationDeadline,
        status: form.status,
      };

      if (editingJob) {
        await jobService.updateJob(editingJob._id, payload);
        showSuccess('Job posting updated.');
      } else {
        await jobService.createJob(payload);
        showSuccess('Job posting published!');
      }
      setModalOpen(false);
      loadJobs();
    } catch (err) {
      showError(err.message || 'Could not save job posting.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (job) => {
    const nextStatus = job.status === 'open' ? 'closed' : 'open';
    try {
      await jobService.updateJob(job._id, { status: nextStatus });
      showSuccess(`Job marked as ${nextStatus}.`);
      loadJobs();
    } catch (err) {
      showError(err.message);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await jobService.deleteJob(deleteTarget._id);
      showSuccess('Job posting deleted.');
      setDeleteTarget(null);
      loadJobs();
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
          <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
            Manage Job Postings
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Create, edit, close, or delete your active listings.
          </p>
        </div>
        <AnimatedButton onClick={openCreateModal}>
          <Plus className="h-4 w-4" />
          Create Job
        </AnimatedButton>
      </div>

      <div className="card flex flex-wrap items-center justify-between gap-3 p-4">
        <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
          Filter by Status:
        </span>
        <select
          className="input-field w-48"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">All Postings</option>
          <option value="open">Open</option>
          <option value="closed">Closed</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      {loading ? (
        <SkeletonLoader count={4} variant="list" />
      ) : jobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No job postings yet"
          description="Create your first job or internship opening to start receiving applications."
          action={
            <AnimatedButton onClick={openCreateModal}>
              Create First Job
            </AnimatedButton>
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
            {jobs.map((job) => (
              <AnimatedCard
                key={job._id}
                stagger
                interactive={false}
                className="flex flex-wrap items-center justify-between gap-4 p-5"
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <CompanyAvatar name={job.company} size="md" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-bold text-[#111827] dark:text-white">{job.title}</h3>
                      <StatusBadge status={job.status} />
                    </div>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {job.company} · {job.location} ({job.workMode}) ·{' '}
                      <span className="capitalize">{job.jobType}</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {job.salaryOrStipend} · Applicants: {job.applicantsCount || 0} · Deadline:{' '}
                      {new Date(job.applicationDeadline).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <AnimatedButton variant="secondary" size="sm" onClick={() => openEditModal(job)}>
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </AnimatedButton>
                  <AnimatedButton variant="secondary" size="sm" onClick={() => handleToggleStatus(job)}>
                    {job.status === 'open' ? (
                      <>
                        <Lock className="h-3.5 w-3.5" />
                        Close
                      </>
                    ) : (
                      <>
                        <Unlock className="h-3.5 w-3.5" />
                        Reopen
                      </>
                    )}
                  </AnimatedButton>
                  <AnimatedButton
                    variant="secondary"
                    size="sm"
                    onClick={() => setDeleteTarget(job)}
                    className="text-[#EF4444]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </AnimatedButton>
                </div>
              </AnimatedCard>
            ))}
          </motion.div>
          <Pagination page={meta.page} totalPages={meta.totalPages} total={meta.total} onPageChange={setPage} />
        </>
      )}

      <AnimatedModal
        open={modalOpen}
        onClose={() => !saving && setModalOpen(false)}
        title={editingJob ? 'Edit Job Posting' : 'Create New Job Posting'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSaveJob} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <AnimatedInput
              id="job-title"
              label="Job Title *"
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Frontend React Intern"
            />
            <AnimatedInput
              id="job-company"
              label="Company *"
              type="text"
              required
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              placeholder="CloudScale Labs"
            />
            <AnimatedInput
              id="job-location"
              label="Location *"
              type="text"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Remote or Austin, TX"
            />
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Work Mode
              </label>
              <select
                className="input-field"
                value={form.workMode}
                onChange={(e) => setForm({ ...form, workMode: e.target.value })}
              >
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
                <option value="onsite">On-site</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Job Type *
              </label>
              <select
                className="input-field"
                value={form.jobType}
                onChange={(e) => setForm({ ...form, jobType: e.target.value })}
              >
                <option value="full-time">Full-Time</option>
                <option value="internship">Internship</option>
                <option value="part-time">Part-Time</option>
                <option value="contract">Contract</option>
              </select>
            </div>
            <AnimatedInput
              id="job-salary"
              label="Salary / Stipend *"
              type="text"
              required
              value={form.salaryOrStipend}
              onChange={(e) => setForm({ ...form, salaryOrStipend: e.target.value })}
              placeholder="$30/hr or $100,000/yr"
            />
            <AnimatedInput
              id="job-exp"
              label="Experience *"
              type="text"
              required
              value={form.experience}
              onChange={(e) => setForm({ ...form, experience: e.target.value })}
              placeholder="0-2 years"
            />
            <AnimatedInput
              id="job-deadline"
              label="Application Deadline *"
              type="date"
              required
              value={form.applicationDeadline}
              onChange={(e) => setForm({ ...form, applicationDeadline: e.target.value })}
            />
          </div>

          <AnimatedInput
            id="job-skills"
            label="Skills (comma-separated)"
            type="text"
            value={form.skillsText}
            onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
            placeholder="React, Node.js, MongoDB, Tailwind CSS"
          />

          <AnimatedInput
            id="job-desc"
            label="Description * (min 20 characters)"
            as="textarea"
            rows={4}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <AnimatedInput
            id="job-reqs"
            label="Requirements (one per line)"
            as="textarea"
            rows={3}
            value={form.requirementsText}
            onChange={(e) => setForm({ ...form, requirementsText: e.target.value })}
            placeholder="Strong JavaScript fundamentals&#10;Experience with REST APIs"
          />

          <div className="flex justify-end gap-3 pt-2">
            <AnimatedButton variant="secondary" onClick={() => setModalOpen(false)} disabled={saving}>
              Cancel
            </AnimatedButton>
            <AnimatedButton type="submit" loading={saving}>
              {saving ? 'Saving...' : editingJob ? 'Update Job' : 'Publish Job'}
            </AnimatedButton>
          </div>
        </form>
      </AnimatedModal>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Job Posting"
        message={`Permanently delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete Job"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
