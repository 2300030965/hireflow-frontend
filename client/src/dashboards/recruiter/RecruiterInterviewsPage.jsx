import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Video, Phone, MapPin, CheckCircle2, XCircle, LayoutGrid, List } from 'lucide-react';
import { interviewService } from '../../services/interviewService';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { ConfirmModal } from '../../components/ConfirmModal';
import { AnimatedCard } from '../../components/AnimatedCard';
import { AnimatedButton } from '../../components/AnimatedButton';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { interviewWorkspaceImg } from '../../assets/images';
import { staggerContainer } from '../../utils/animations';

export const RecruiterInterviewsPage = () => {
  const { showSuccess, showError } = useToast();
  const [interviews, setInterviews] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const loadInterviews = useCallback(async () => {
    setLoading(true);
    try {
      const list = await interviewService.getInterviews({ status: statusFilter });
      setInterviews(list);
    } catch (err) {
      showError(err.message || 'Failed to load interviews.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, showError]);

  useEffect(() => {
    loadInterviews();
  }, [loadInterviews]);

  const groupedByDate = useMemo(() => {
    const groups = {};
    interviews.forEach((item) => {
      const dateKey = new Date(item.interviewDate).toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(item);
    });
    return Object.entries(groups);
  }, [interviews]);

  const handleMarkCompleted = async (interviewId) => {
    try {
      await interviewService.updateInterview(interviewId, { status: 'completed' });
      showSuccess('Interview marked as completed.');
      loadInterviews();
    } catch (err) {
      showError(err.message);
    }
  };

  const handleConfirmCancel = async () => {
    if (!cancelTarget) return;
    setCancelling(true);
    try {
      await interviewService.cancelInterview(cancelTarget._id);
      showSuccess('Interview cancelled and applicant notified.');
      setCancelTarget(null);
      loadInterviews();
    } catch (err) {
      showError(err.message);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card grid items-center gap-6 overflow-hidden p-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
            Interview Management
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Track scheduled interviews, mark completion, or cancel sessions. (Schedule new interviews from
            Candidates &amp; Apps.)
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <select
              className="input-field w-44"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Interviews</option>
              <option value="scheduled">Scheduled</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <div className="inline-flex rounded-xl border border-slate-200 bg-[#F8FAFC] p-1 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#5145CD] shadow-sm dark:bg-slate-900 dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Cards
              </button>
              <button
                type="button"
                onClick={() => setViewMode('calendar')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  viewMode === 'calendar'
                    ? 'bg-white text-[#5145CD] shadow-sm dark:bg-slate-900 dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                Calendar
              </button>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5">
          <ImageWithFallback
            src={interviewWorkspaceImg}
            alt="Interview calendar coordination"
            className="h-40 w-full rounded-xl object-cover"
          />
        </div>
      </div>

      {loading ? (
        <SkeletonLoader count={4} />
      ) : interviews.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No interviews found"
          description="Schedule interviews directly from the Candidates & Apps review screen."
        />
      ) : viewMode === 'calendar' ? (
        <div className="space-y-6">
          {groupedByDate.map(([dateLabel, items]) => (
            <div key={dateLabel} className="space-y-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#5145CD]" />
                <h2 className="text-sm font-bold uppercase tracking-wide text-[#5145CD] dark:text-indigo-300">
                  {dateLabel}
                </h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {items.map((item) => (
                  <AnimatedCard key={item._id} className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-bold text-[#111827] dark:text-white">
                          {item.applicantId?.fullName}
                        </p>
                        <p className="text-xs font-medium text-[#5145CD] dark:text-indigo-400">
                          {item.jobId?.title} · {item.interviewTime}
                        </p>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>
                    <p className="mt-2 truncate text-xs text-slate-600 dark:text-slate-400">
                      {item.interviewMode}: {item.meetingDetails}
                    </p>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid gap-4 md:grid-cols-2"
        >
          {interviews.map((item) => {
            const ModeIcon =
              item.interviewMode === 'video' ? Video : item.interviewMode === 'phone' ? Phone : MapPin;
            return (
              <AnimatedCard key={item._id} stagger className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-[#111827] dark:text-white">
                      {item.applicantId?.fullName}
                    </h3>
                    <p className="text-xs font-medium text-[#5145CD] dark:text-indigo-400">
                      {item.jobId?.title}
                    </p>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <div className="mt-3 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#5145CD]" />
                    {new Date(item.interviewDate).toLocaleDateString()}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#8B5CF6]" />
                    {item.interviewTime}
                  </p>
                  <p className="flex items-center gap-2 capitalize">
                    <ModeIcon className="h-4 w-4 text-[#06B6D4]" />
                    {item.interviewMode}:{' '}
                    <span className="truncate font-medium text-[#5145CD] dark:text-indigo-400">
                      {item.meetingDetails}
                    </span>
                  </p>
                </div>

                {item.status === 'scheduled' && (
                  <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <AnimatedButton
                      variant="secondary"
                      size="sm"
                      onClick={() => handleMarkCompleted(item._id)}
                      className="text-[#16A34A]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Complete
                    </AnimatedButton>
                    <AnimatedButton
                      variant="secondary"
                      size="sm"
                      onClick={() => setCancelTarget(item)}
                      className="text-[#EF4444]"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Cancel
                    </AnimatedButton>
                  </div>
                )}
              </AnimatedCard>
            );
          })}
        </motion.div>
      )}

      <ConfirmModal
        open={Boolean(cancelTarget)}
        title="Cancel Interview"
        message={`Cancel the interview with ${cancelTarget?.applicantId?.fullName}? They will receive a notification.`}
        confirmLabel="Cancel Interview"
        loading={cancelling}
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancelTarget(null)}
      />
    </div>
  );
};
