import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, Trash2, ArrowRight } from 'lucide-react';
import { savedJobService } from '../../services/savedJobService';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { AnimatedCard } from '../../components/AnimatedCard';
import { CompanyAvatar } from '../../components/CompanyAvatar';
import { staggerContainer } from '../../utils/animations';

export const SavedJobsPage = () => {
  const { showSuccess, showError } = useToast();
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadSavedJobs = useCallback(async () => {
    setLoading(true);
    try {
      const items = await savedJobService.getSavedJobs();
      setSavedJobs(items);
    } catch (err) {
      showError(err.message || 'Failed to load saved jobs.');
    } finally {
      setLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    loadSavedJobs();
  }, [loadSavedJobs]);

  const handleRemove = async (jobId) => {
    try {
      await savedJobService.removeSavedJob(jobId);
      setSavedJobs((prev) => prev.filter((item) => item.jobId._id !== jobId));
      showSuccess('Job removed from saved list.');
    } catch (err) {
      showError(err.message);
    }
  };

  if (loading) return <SkeletonLoader count={4} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">Saved Jobs</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Jobs and internships you bookmarked for later.
        </p>
      </div>

      {savedJobs.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="No saved jobs yet"
          description="Bookmark interesting positions while browsing to keep them handy."
          action={
            <Link to="/applicant/jobs" className="btn-primary">
              Browse Jobs
            </Link>
          }
        />
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid gap-4 md:grid-cols-2"
        >
          {savedJobs.map(({ _id, jobId: job, savedAt }) => (
            <AnimatedCard key={_id} stagger className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <CompanyAvatar name={job.company} size="md" />
                    <div>
                      <h3 className="text-lg font-bold text-[#111827] dark:text-white">{job.title}</h3>
                      <p className="text-sm font-medium text-[#5145CD] dark:text-indigo-400">
                        {job.company}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={job.status} />
                </div>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  {job.location} ({job.workMode}) · {job.salaryOrStipend} · Saved{' '}
                  {new Date(savedAt).toLocaleDateString()}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => handleRemove(job._id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EF4444] hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
                <Link
                  to={`/jobs/${job._id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#5145CD] hover:underline dark:text-indigo-400"
                >
                  View &amp; Apply
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </AnimatedCard>
          ))}
        </motion.div>
      )}
    </div>
  );
};
