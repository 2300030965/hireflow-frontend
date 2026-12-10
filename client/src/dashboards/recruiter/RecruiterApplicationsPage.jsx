import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, User, CalendarPlus, CheckSquare, Send, FileText } from 'lucide-react';
import { applicationService } from '../../services/applicationService';
import { jobService } from '../../services/jobService';
import { interviewService } from '../../services/interviewService';
import { followUpService } from '../../services/followUpService';
import { notificationService } from '../../services/notificationService';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { Pagination } from '../../components/Pagination';
import { AnimatedModal } from '../../components/AnimatedModal';
import { AnimatedButton } from '../../components/AnimatedButton';
import { AnimatedInput } from '../../components/AnimatedInput';
import { AnimatedCard } from '../../components/AnimatedCard';
import { CompanyAvatar } from '../../components/CompanyAvatar';
import { staggerContainer } from '../../utils/animations';

const RECRUITER_STATUSES = [
  'Submitted',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Selected',
  'Rejected',
];

export const RecruiterApplicationsPage = () => {
  const { showSuccess, showError } = useToast();
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [filters, setFilters] = useState({ jobId: 'all', status: 'all', search: '', skill: '', page: 1 });
  const [loading, setLoading] = useState(true);

  const [selectedCandidateApp, setSelectedCandidateApp] = useState(null);
  const [statusModalApp, setStatusModalApp] = useState(null);
  const [statusForm, setStatusForm] = useState({ status: 'Under Review', recruiterNotes: '' });

  const [interviewModalApp, setInterviewModalApp] = useState(null);
  const [interviewForm, setInterviewForm] = useState({
    interviewDate: '',
    interviewTime: '10:00 AM',
    interviewMode: 'video',
    meetingDetails: '',
    notes: '',
  });

  const [followUpModalApp, setFollowUpModalApp] = useState(null);
  const [followUpForm, setFollowUpForm] = useState({ title: '', description: '', dueDate: '' });

  const [notifyModalApp, setNotifyModalApp] = useState(null);
  const [notifyForm, setNotifyForm] = useState({ title: '', message: '' });

  const [submitting, setSubmitting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [appRes, jobRes] = await Promise.all([
        applicationService.getRecruiterApplications({ ...filters, limit: 8 }),
        jobService.getJobs({ mine: 'true', limit: 50 }),
      ]);
      setApplications(appRes.applications);
      setMeta(appRes.meta);
      setJobs(jobRes.jobs);
    } catch (err) {
      showError(err.message || 'Failed to load candidate applications.');
    } finally {
      setLoading(false);
    }
  }, [filters, showError]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await applicationService.updateStatus(statusModalApp._id, statusForm);
      showSuccess('Application status updated and candidate notified.');
      setStatusModalApp(null);
      loadData();
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleScheduleInterview = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await interviewService.scheduleInterview({
        applicationId: interviewModalApp._id,
        ...interviewForm,
      });
      showSuccess('Interview scheduled and applicant notified!');
      setInterviewModalApp(null);
      loadData();
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateFollowUp = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await followUpService.createFollowUp({
        applicationId: followUpModalApp._id,
        ...followUpForm,
      });
      showSuccess('Follow-up task added!');
      setFollowUpModalApp(null);
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendNotification = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await notificationService.sendNotification({
        recipientId: notifyModalApp.applicantId._id,
        title: notifyForm.title.trim(),
        message: notifyForm.message.trim(),
        type: 'message',
      });
      showSuccess('Notification sent to candidate!');
      setNotifyModalApp(null);
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
          Candidates &amp; Applications
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Search candidates, review profiles, update hiring stages, schedule interviews, and assign follow-ups.
        </p>
      </div>

      <div className="card grid gap-3 p-4 md:grid-cols-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            className="input-field pl-10"
            placeholder="Search candidate or job..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
          />
        </div>
        <input
          type="text"
          className="input-field"
          placeholder="Filter by skill (e.g. React)..."
          value={filters.skill}
          onChange={(e) => setFilters({ ...filters, skill: e.target.value, page: 1 })}
        />
        <select
          className="input-field"
          value={filters.jobId}
          onChange={(e) => setFilters({ ...filters, jobId: e.target.value, page: 1 })}
        >
          <option value="all">All Jobs</option>
          {jobs.map((j) => (
            <option key={j._id} value={j._id}>
              {j.title}
            </option>
          ))}
        </select>
        <select
          className="input-field"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}
        >
          <option value="all">All Statuses</option>
          {[...RECRUITER_STATUSES, 'Withdrawn'].map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <SkeletonLoader count={4} variant="list" />
      ) : applications.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No matching applications"
          description="Applications submitted to your job postings will appear here."
        />
      ) : (
        <>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {applications.map((app) => (
              <AnimatedCard key={app._id} stagger interactive={false} className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <CompanyAvatar name={app.applicantId?.fullName || 'Applicant'} size="md" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-bold text-[#111827] dark:text-white">
                          {app.applicantId?.fullName}
                        </h3>
                        <StatusBadge status={app.status} />
                      </div>
                      <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                        {app.applicantId?.email} · Applied for{' '}
                        <span className="font-semibold text-[#5145CD] dark:text-indigo-400">
                          {app.jobId?.title}
                        </span>
                      </p>
                      {app.applicantId?.profile?.skills?.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {app.applicantId.profile.skills.slice(0, 6).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-lg bg-[#F1F5F9] px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <AnimatedButton
                      variant="secondary"
                      size="sm"
                      onClick={() => setSelectedCandidateApp(app)}
                    >
                      <User className="h-3.5 w-3.5" />
                      Profile
                    </AnimatedButton>
                    {app.status !== 'Withdrawn' && (
                      <>
                        <AnimatedButton
                          size="sm"
                          onClick={() => {
                            setStatusModalApp(app);
                            setStatusForm({
                              status: app.status === 'Submitted' ? 'Under Review' : app.status,
                              recruiterNotes: app.recruiterNotes || '',
                            });
                          }}
                        >
                          Update Status
                        </AnimatedButton>
                        <AnimatedButton
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setInterviewModalApp(app);
                            setInterviewForm({
                              interviewDate: new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10),
                              interviewTime: '11:00 AM',
                              interviewMode: 'video',
                              meetingDetails: '',
                              notes: '',
                            });
                          }}
                        >
                          <CalendarPlus className="h-3.5 w-3.5" />
                          Interview
                        </AnimatedButton>
                        <AnimatedButton
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setFollowUpModalApp(app);
                            setFollowUpForm({
                              title: `Follow up with ${app.applicantId?.fullName}`,
                              description: '',
                              dueDate: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
                            });
                          }}
                        >
                          <CheckSquare className="h-3.5 w-3.5" />
                          Follow-up
                        </AnimatedButton>
                        <AnimatedButton
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setNotifyModalApp(app);
                            setNotifyForm({ title: '', message: '' });
                          }}
                        >
                          <Send className="h-3.5 w-3.5" />
                          Notify
                        </AnimatedButton>
                      </>
                    )}
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </motion.div>
          <Pagination
            page={meta.page}
            totalPages={meta.totalPages}
            total={meta.total}
            onPageChange={(next) => setFilters((prev) => ({ ...prev, page: next }))}
          />
        </>
      )}

      {/* Candidate Profile Modal */}
      <AnimatedModal
        open={Boolean(selectedCandidateApp)}
        onClose={() => setSelectedCandidateApp(null)}
        title={selectedCandidateApp?.applicantId?.fullName}
        subtitle={selectedCandidateApp?.applicantId?.profile?.headline || 'Candidate Profile'}
      >
        {selectedCandidateApp && (
          <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <p>
              <span className="font-semibold text-[#111827] dark:text-white">Email:</span>{' '}
              {selectedCandidateApp.applicantId?.email}
            </p>
            <p>
              <span className="font-semibold text-[#111827] dark:text-white">Phone:</span>{' '}
              {selectedCandidateApp.applicantId?.phone || 'Not provided'}
            </p>
            <p>
              <span className="font-semibold text-[#111827] dark:text-white">Education:</span>{' '}
              {selectedCandidateApp.applicantId?.profile?.education || 'Not provided'}
            </p>
            <p>
              <span className="font-semibold text-[#111827] dark:text-white">Resume Link:</span>{' '}
              <a
                href={selectedCandidateApp.resumeInfo?.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#5145CD] underline dark:text-indigo-400"
              >
                {selectedCandidateApp.resumeInfo?.resumeUrl}
              </a>
            </p>
            {selectedCandidateApp.coverLetter && (
              <div className="rounded-xl bg-[#F8FAFC] p-3 text-xs dark:bg-slate-800">
                <p className="font-semibold text-[#111827] dark:text-white">Cover Letter:</p>
                <p className="mt-1 whitespace-pre-line">{selectedCandidateApp.coverLetter}</p>
              </div>
            )}
            <div className="flex justify-end pt-3">
              <AnimatedButton onClick={() => setSelectedCandidateApp(null)}>Close</AnimatedButton>
            </div>
          </div>
        )}
      </AnimatedModal>

      {/* Update Status Modal */}
      <AnimatedModal
        open={Boolean(statusModalApp)}
        onClose={() => !submitting && setStatusModalApp(null)}
        title="Update Application Status"
        subtitle={
          statusModalApp
            ? `${statusModalApp.applicantId?.fullName} — ${statusModalApp.jobId?.title}`
            : ''
        }
        maxWidth="max-w-md"
      >
        <form onSubmit={handleUpdateStatus} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Status
            </label>
            <select
              className="input-field"
              value={statusForm.status}
              onChange={(e) => setStatusForm({ ...statusForm, status: e.target.value })}
            >
              {RECRUITER_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
          <AnimatedInput
            id="rec-notes"
            label="Recruiter Notes"
            as="textarea"
            rows={3}
            value={statusForm.recruiterNotes}
            onChange={(e) => setStatusForm({ ...statusForm, recruiterNotes: e.target.value })}
            placeholder="Optional feedback visible to candidate..."
          />
          <div className="flex justify-end gap-3">
            <AnimatedButton variant="secondary" onClick={() => setStatusModalApp(null)}>
              Cancel
            </AnimatedButton>
            <AnimatedButton type="submit" loading={submitting}>
              {submitting ? 'Saving...' : 'Save Status'}
            </AnimatedButton>
          </div>
        </form>
      </AnimatedModal>

      {/* Schedule Interview Modal */}
      <AnimatedModal
        open={Boolean(interviewModalApp)}
        onClose={() => !submitting && setInterviewModalApp(null)}
        title="Schedule Interview"
        subtitle={interviewModalApp ? `Candidate: ${interviewModalApp.applicantId?.fullName}` : ''}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleScheduleInterview} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <AnimatedInput
              id="int-date"
              label="Date *"
              type="date"
              required
              value={interviewForm.interviewDate}
              onChange={(e) => setInterviewForm({ ...interviewForm, interviewDate: e.target.value })}
            />
            <AnimatedInput
              id="int-time"
              label="Time *"
              type="text"
              required
              value={interviewForm.interviewTime}
              onChange={(e) => setInterviewForm({ ...interviewForm, interviewTime: e.target.value })}
              placeholder="2:30 PM EST"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Mode *
            </label>
            <select
              className="input-field"
              value={interviewForm.interviewMode}
              onChange={(e) => setInterviewForm({ ...interviewForm, interviewMode: e.target.value })}
            >
              <option value="video">Video Call</option>
              <option value="phone">Phone Screen</option>
              <option value="in-person">In-Person</option>
            </select>
          </div>
          <AnimatedInput
            id="int-details"
            label="Meeting Link / Address *"
            type="text"
            required
            value={interviewForm.meetingDetails}
            onChange={(e) => setInterviewForm({ ...interviewForm, meetingDetails: e.target.value })}
            placeholder="https://meet.google.com/..."
          />
          <AnimatedInput
            id="int-notes"
            label="Instructions / Notes"
            as="textarea"
            rows={2}
            value={interviewForm.notes}
            onChange={(e) => setInterviewForm({ ...interviewForm, notes: e.target.value })}
          />
          <div className="flex justify-end gap-3">
            <AnimatedButton variant="secondary" onClick={() => setInterviewModalApp(null)}>
              Cancel
            </AnimatedButton>
            <AnimatedButton type="submit" loading={submitting}>
              {submitting ? 'Scheduling...' : 'Schedule'}
            </AnimatedButton>
          </div>
        </form>
      </AnimatedModal>

      {/* Follow-up Modal */}
      <AnimatedModal
        open={Boolean(followUpModalApp)}
        onClose={() => !submitting && setFollowUpModalApp(null)}
        title="Create Follow-up Task"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleCreateFollowUp} className="space-y-4">
          <AnimatedInput
            id="fu-title"
            label="Task Title *"
            type="text"
            required
            value={followUpForm.title}
            onChange={(e) => setFollowUpForm({ ...followUpForm, title: e.target.value })}
          />
          <AnimatedInput
            id="fu-due"
            label="Due Date *"
            type="date"
            required
            value={followUpForm.dueDate}
            onChange={(e) => setFollowUpForm({ ...followUpForm, dueDate: e.target.value })}
          />
          <AnimatedInput
            id="fu-desc"
            label="Description"
            as="textarea"
            rows={3}
            value={followUpForm.description}
            onChange={(e) => setFollowUpForm({ ...followUpForm, description: e.target.value })}
          />
          <div className="flex justify-end gap-3">
            <AnimatedButton variant="secondary" onClick={() => setFollowUpModalApp(null)}>
              Cancel
            </AnimatedButton>
            <AnimatedButton type="submit" loading={submitting}>
              {submitting ? 'Creating...' : 'Create Task'}
            </AnimatedButton>
          </div>
        </form>
      </AnimatedModal>

      {/* Notify Candidate Modal */}
      <AnimatedModal
        open={Boolean(notifyModalApp)}
        onClose={() => !submitting && setNotifyModalApp(null)}
        title="Notify Candidate"
        subtitle={notifyModalApp ? `To: ${notifyModalApp.applicantId?.fullName}` : ''}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSendNotification} className="space-y-4">
          <AnimatedInput
            id="notif-title"
            label="Title *"
            type="text"
            required
            value={notifyForm.title}
            onChange={(e) => setNotifyForm({ ...notifyForm, title: e.target.value })}
            placeholder="Coding Assessment Next Steps"
          />
          <AnimatedInput
            id="notif-msg"
            label="Message *"
            as="textarea"
            rows={3}
            required
            value={notifyForm.message}
            onChange={(e) => setNotifyForm({ ...notifyForm, message: e.target.value })}
          />
          <div className="flex justify-end gap-3">
            <AnimatedButton variant="secondary" onClick={() => setNotifyModalApp(null)}>
              Cancel
            </AnimatedButton>
            <AnimatedButton type="submit" loading={submitting}>
              {submitting ? 'Sending...' : 'Send Notification'}
            </AnimatedButton>
          </div>
        </form>
      </AnimatedModal>
    </div>
  );
};
