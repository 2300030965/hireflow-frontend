import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Briefcase,
  DollarSign,
  Clock,
  Building2,
  Bookmark,
  Send,
  ArrowLeft,
  CheckCircle2,
  UserCheck,
  Users,
} from 'lucide-react';
import { jobService } from '../services/jobService';
import { applicationService } from '../services/applicationService';
import { savedJobService } from '../services/savedJobService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { StatusBadge } from '../components/StatusBadge';
import { AnimatedModal } from '../components/AnimatedModal';
import { AnimatedButton } from '../components/AnimatedButton';
import { AnimatedInput } from '../components/AnimatedInput';
import { CompanyAvatar } from '../components/CompanyAvatar';
import { fadeUp } from '../utils/animations';

export const JobDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { showSuccess, showError } = useToast();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  const [showApplyModal, setShowApplyModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [applicationForm, setApplicationForm] = useState({
    resumeUrl: user?.profile?.resumeUrl || '',
    resumeName: 'Resume.pdf',
    portfolioUrl: user?.profile?.portfolioUrl || '',
    coverLetter: '',
  });

  useEffect(() => {
    let active = true;
    const loadJobAndState = async () => {
      setLoading(true);
      setError('');
      try {
        const jobData = await jobService.getJobById(id);
        if (!active) return;
        setJob(jobData);

        if (isAuthenticated && user?.role === 'applicant') {
          const [savedList, myApps] = await Promise.all([
            savedJobService.getSavedJobs(),
            applicationService.getMyApplications({ limit: 50 }),
          ]);
          if (!active) return;
          setIsSaved(savedList.some((s) => s.jobId?._id === id));
          setAlreadyApplied(myApps.applications.some((a) => a.jobId?._id === id));
          setApplicationForm((prev) => ({
            ...prev,
            resumeUrl: prev.resumeUrl || user?.profile?.resumeUrl || '',
            portfolioUrl: prev.portfolioUrl || user?.profile?.portfolioUrl || '',
          }));
        }
      } catch (err) {
        if (active) setError(err.message || 'Failed to load job details.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadJobAndState();
    return () => {
      active = false;
    };
  }, [id, isAuthenticated, user]);

  const handleToggleSave = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      if (isSaved) {
        await savedJobService.removeSavedJob(job._id);
        setIsSaved(false);
        showSuccess('Removed from saved jobs.');
      } else {
        await savedJobService.saveJob(job._id);
        setIsSaved(true);
        showSuccess('Job saved!');
      }
    } catch (err) {
      showError(err.message);
    }
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!applicationForm.resumeUrl.trim()) {
      showError('Please provide a resume URL or link.');
      return;
    }

    setSubmitting(true);
    try {
      await applicationService.applyToJob({
        jobId: job._id,
        resumeInfo: {
          resumeUrl: applicationForm.resumeUrl.trim(),
          resumeName: applicationForm.resumeName.trim() || 'Resume',
          portfolioUrl: applicationForm.portfolioUrl.trim(),
        },
        coverLetter: applicationForm.coverLetter.trim(),
      });
      setAlreadyApplied(true);
      setShowApplyModal(false);
      showSuccess('Application submitted successfully!');
    } catch (err) {
      showError(err.message || 'Could not submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading job details..." />;

  if (error || !job) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-[#EF4444]">{error || 'Job not found.'}</p>
        <Link to="/jobs" className="btn-secondary mt-4">
          Back to Jobs
        </Link>
      </div>
    );
  }

  const deadlinePassed = job.applicationDeadline && new Date(job.applicationDeadline) < new Date();
  const canApply = job.status === 'open' && !deadlinePassed;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/jobs"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-[#5145CD] dark:text-slate-400 dark:hover:text-indigo-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Jobs
      </Link>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" className="card p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
          <div className="flex items-start gap-4">
            <CompanyAvatar name={job.company} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white sm:text-3xl">
                  {job.title}
                </h1>
                <StatusBadge status={job.status} />
              </div>
              <div className="mt-2 flex items-center gap-2 text-base font-semibold text-[#5145CD] dark:text-indigo-400">
                <Building2 className="h-4 w-4" />
                {job.company}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {user?.role === 'applicant' && (
              <AnimatedButton variant="secondary" onClick={handleToggleSave}>
                <Bookmark
                  className={`h-4 w-4 ${isSaved ? 'fill-[#5145CD] text-[#5145CD] dark:fill-indigo-400 dark:text-indigo-400' : ''}`}
                />
                {isSaved ? 'Saved' : 'Save Job'}
              </AnimatedButton>
            )}

            {!isAuthenticated ? (
              <Link to="/login" className="btn-primary">
                Sign In to Apply
              </Link>
            ) : user?.role === 'applicant' ? (
              alreadyApplied ? (
                <span className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-[#16A34A] ring-1 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-500/30">
                  <CheckCircle2 className="h-4 w-4" />
                  Already Applied
                </span>
              ) : (
                <AnimatedButton
                  disabled={!canApply}
                  onClick={() => setShowApplyModal(true)}
                >
                  <Send className="h-4 w-4" />
                  {canApply ? 'Apply Now' : 'Applications Closed'}
                </AnimatedButton>
              )
            ) : null}
          </div>
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl bg-[#F8FAFC] p-4 dark:bg-slate-800/70 sm:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Location</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#111827] dark:text-white">
              <MapPin className="h-4 w-4 text-[#5145CD] dark:text-[#8B5CF6]" />
              {job.location} ({job.workMode})
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Job Type</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold capitalize text-[#111827] dark:text-white">
              <Briefcase className="h-4 w-4 text-[#8B5CF6]" />
              {job.jobType}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Compensation</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#111827] dark:text-white">
              <DollarSign className="h-4 w-4 text-[#16A34A]" />
              {job.salaryOrStipend}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Deadline</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#111827] dark:text-white">
              <Clock className="h-4 w-4 text-[#06B6D4]" />
              {new Date(job.applicationDeadline).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-[#111827] dark:text-white">Role Description</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {job.description}
            </p>
          </div>

          {job.requirements?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-[#111827] dark:text-white">Requirements</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
                {job.requirements.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>
            </div>
          )}

          {job.skills?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-[#111827] dark:text-white">Key Skills</h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-4">
              <span>
                Experience Level:{' '}
                <span className="font-semibold text-slate-700 dark:text-slate-200">{job.experience}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                Total Applicants:{' '}
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {job.applicantsCount || 0}
                </span>
              </span>
            </div>
            {job.recruiterId?.fullName && (
              <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <UserCheck className="h-3.5 w-3.5 text-[#5145CD] dark:text-[#8B5CF6]" />
                Posted by <span className="font-semibold">{job.recruiterId.fullName}</span>
                {job.recruiterId.profile?.designation ? ` (${job.recruiterId.profile.designation})` : ''}
              </span>
            )}
          </div>
        </div>
      </motion.div>

      <AnimatedModal
        open={showApplyModal}
        onClose={() => !submitting && setShowApplyModal(false)}
        title={`Apply for ${job.title}`}
        subtitle={job.company}
      >
        <form onSubmit={handleApplySubmit} className="space-y-4">
          <AnimatedInput
            id="apply-resume-url"
            label="Resume Link (Google Drive / PDF URL) *"
            type="text"
            required
            value={applicationForm.resumeUrl}
            onChange={(e) => setApplicationForm({ ...applicationForm, resumeUrl: e.target.value })}
            placeholder="https://drive.google.com/file/d/..."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <AnimatedInput
              id="apply-resume-name"
              label="Resume File Label"
              type="text"
              value={applicationForm.resumeName}
              onChange={(e) => setApplicationForm({ ...applicationForm, resumeName: e.target.value })}
              placeholder="My_Resume.pdf"
            />
            <AnimatedInput
              id="apply-portfolio-url"
              label="Portfolio / GitHub URL"
              type="text"
              value={applicationForm.portfolioUrl}
              onChange={(e) => setApplicationForm({ ...applicationForm, portfolioUrl: e.target.value })}
              placeholder="https://github.com/username"
            />
          </div>

          <AnimatedInput
            id="apply-cover-letter"
            label="Cover Letter"
            as="textarea"
            rows={4}
            value={applicationForm.coverLetter}
            onChange={(e) => setApplicationForm({ ...applicationForm, coverLetter: e.target.value })}
            placeholder="Briefly describe why you are a strong fit for this role..."
          />

          <div className="flex justify-end gap-3 pt-2">
            <AnimatedButton
              variant="secondary"
              onClick={() => setShowApplyModal(false)}
              disabled={submitting}
            >
              Cancel
            </AnimatedButton>
            <AnimatedButton type="submit" loading={submitting}>
              {submitting ? 'Submitting...' : 'Submit Application'}
            </AnimatedButton>
          </div>
        </form>
      </AnimatedModal>
    </div>
  );
};
