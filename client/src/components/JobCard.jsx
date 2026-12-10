import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Clock, DollarSign, Bookmark, ArrowRight } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { AnimatedCard } from './AnimatedCard';
import { CompanyAvatar } from './CompanyAvatar';

export const JobCard = ({
  job,
  isSaved = false,
  onToggleSave = null,
  showSaveButton = false,
  stagger = false,
}) => {
  const deadline = job.applicationDeadline
    ? new Date(job.applicationDeadline).toLocaleDateString()
    : 'Open';

  return (
    <AnimatedCard stagger={stagger} className="group flex flex-col justify-between p-5">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <CompanyAvatar
              name={job.company}
              size="md"
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="min-w-0">
              <Link
                to={`/jobs/${job._id}`}
                className="block truncate text-base font-bold text-[#111827] transition-colors hover:text-[#5145CD] dark:text-white dark:hover:text-[#8B5CF6]"
              >
                {job.title}
              </Link>
              <p className="mt-0.5 truncate text-sm font-medium text-[#5145CD] dark:text-indigo-400">
                {job.company}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <StatusBadge status={job.status} />
            {showSaveButton && onToggleSave && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.84 }}
                whileHover={{ scale: 1.08 }}
                onClick={() => onToggleSave(job._id)}
                className={`rounded-xl border p-2 transition-colors ${
                  isSaved
                    ? 'border-indigo-200 bg-indigo-50 text-[#5145CD] dark:border-indigo-500/40 dark:bg-indigo-500/20 dark:text-indigo-300'
                    : 'border-slate-200 text-slate-400 hover:border-indigo-200 hover:bg-slate-50 hover:text-[#5145CD] dark:border-slate-700 dark:hover:bg-slate-800'
                }`}
                title={isSaved ? 'Remove from saved jobs' : 'Save job'}
                aria-label={isSaved ? 'Remove from saved jobs' : 'Save job'}
              >
                <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
              </motion.button>
            )}
          </div>
        </div>

        <p className="mt-3.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {job.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-3.5 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#5145CD] dark:text-[#8B5CF6]" />
            {job.location} ({job.workMode})
          </span>
          <span className="inline-flex items-center gap-1 capitalize">
            <Briefcase className="h-3.5 w-3.5 text-[#8B5CF6]" />
            {job.jobType}
          </span>
          <span className="inline-flex items-center gap-1">
            <DollarSign className="h-3.5 w-3.5 text-[#16A34A]" />
            {job.salaryOrStipend}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[#06B6D4]" />
            Due {deadline}
          </span>
        </div>

        {job.skills?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {job.skills.slice(0, 5).map((skill) => (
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

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Experience: <span className="font-medium text-slate-700 dark:text-slate-300">{job.experience}</span>
        </span>
        <Link
          to={`/jobs/${job._id}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#5145CD] transition-all group-hover:gap-1.5 hover:text-[#4338CA] dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </AnimatedCard>
  );
};
