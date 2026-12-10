import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Video, MapPin, Phone, Copy, Check } from 'lucide-react';
import { interviewService } from '../../services/interviewService';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { AnimatedCard } from '../../components/AnimatedCard';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { interviewWorkspaceImg } from '../../assets/images';
import { staggerContainer } from '../../utils/animations';

export const ApplicantInterviewsPage = () => {
  const { showSuccess, showError } = useToast();
  const [interviews, setInterviews] = useState([]);
  const [tab, setTab] = useState('all');
  const [copiedId, setCopiedId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadInterviews = async () => {
      try {
        const list = await interviewService.getInterviews();
        if (active) setInterviews(list);
      } catch (err) {
        if (active) showError(err.message || 'Failed to load interviews.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadInterviews();
    return () => {
      active = false;
    };
  }, [showError]);

  const filtered = useMemo(() => {
    if (tab === 'upcoming') return interviews.filter((i) => ['scheduled', 'rescheduled'].includes(i.status));
    if (tab === 'completed') return interviews.filter((i) => i.status === 'completed');
    return interviews;
  }, [interviews, tab]);

  const handleCopyDetails = async (id, details) => {
    try {
      await navigator.clipboard?.writeText(details);
      setCopiedId(id);
      showSuccess('Meeting details copied.');
      setTimeout(() => setCopiedId(null), 1500);
    } catch (_err) {
      showError('Could not copy meeting details.');
    }
  };

  if (loading) return <SkeletonLoader count={4} />;

  return (
    <div className="space-y-6">
      <div className="card grid items-center gap-6 overflow-hidden p-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">Interview Schedule</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            View upcoming, rescheduled, and completed interviews scheduled by recruiters.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Interviews' },
              { id: 'upcoming', label: 'Upcoming' },
              { id: 'completed', label: 'Completed' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  tab === item.id
                    ? 'bg-gradient-to-r from-[#5145CD] to-[#8B5CF6] text-white shadow-sm'
                    : 'bg-[#F1F5F9] text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5">
          <ImageWithFallback
            src={interviewWorkspaceImg}
            alt="Interview calendar and video meeting workspace"
            className="h-40 w-full rounded-xl object-cover"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No interviews in this view"
          description="When a recruiter schedules an interview for your application, details will appear here."
        />
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid gap-4 md:grid-cols-2"
        >
          {filtered.map((item) => {
            const ModeIcon =
              item.interviewMode === 'video' ? Video : item.interviewMode === 'phone' ? Phone : MapPin;

            return (
              <AnimatedCard key={item._id} stagger className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#111827] dark:text-white">
                      {item.jobId?.title}
                    </h3>
                    <p className="text-sm font-medium text-[#5145CD] dark:text-indigo-400">
                      {item.jobId?.company}
                    </p>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <div className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#5145CD]" />
                    {new Date(item.interviewDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#8B5CF6]" />
                    {item.interviewTime}
                  </div>
                  <div className="flex items-center justify-between gap-2 capitalize">
                    <span className="flex items-center gap-2 truncate">
                      <ModeIcon className="h-4 w-4 shrink-0 text-[#06B6D4]" />
                      {item.interviewMode}:{' '}
                      <span className="truncate font-semibold text-[#5145CD] dark:text-indigo-400">
                        {item.meetingDetails}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyDetails(item._id, item.meetingDetails)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#5145CD] dark:hover:bg-slate-800"
                      title="Copy meeting link or details"
                    >
                      {copiedId === item._id ? (
                        <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {item.notes && (
                  <p className="mt-3 rounded-xl bg-[#F8FAFC] p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {item.notes}
                  </p>
                )}
              </AnimatedCard>
            );
          })}
        </motion.div>
      )}
    </div>
  );
};
