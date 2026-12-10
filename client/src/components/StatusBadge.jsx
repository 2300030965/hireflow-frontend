const STATUS_STYLES = {
  Submitted:
    'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
  'Under Review':
    'bg-blue-50 text-[#2563EB] ring-blue-200/80 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-500/30',
  Shortlisted:
    'bg-indigo-50 text-[#5145CD] ring-indigo-200/80 dark:bg-indigo-950/60 dark:text-indigo-300 dark:ring-indigo-500/30',
  'Interview Scheduled':
    'bg-amber-50 text-amber-700 ring-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30',
  Selected:
    'bg-emerald-50 text-[#16A34A] ring-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30',
  Rejected:
    'bg-rose-50 text-[#EF4444] ring-rose-200/80 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/30',
  Withdrawn:
    'bg-slate-200/80 text-slate-600 ring-slate-300/70 dark:bg-slate-800 dark:text-slate-400 dark:ring-slate-700',
  open:
    'bg-emerald-50 text-[#16A34A] ring-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30',
  closed:
    'bg-rose-50 text-[#EF4444] ring-rose-200/80 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/30',
  draft:
    'bg-amber-50 text-amber-700 ring-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30',
  active:
    'bg-emerald-50 text-[#16A34A] ring-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30',
  inactive:
    'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
  suspended:
    'bg-rose-50 text-[#EF4444] ring-rose-200/80 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/30',
  scheduled:
    'bg-indigo-50 text-[#5145CD] ring-indigo-200/80 dark:bg-indigo-950/60 dark:text-indigo-300 dark:ring-indigo-500/30',
  rescheduled:
    'bg-amber-50 text-amber-700 ring-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30',
  completed:
    'bg-emerald-50 text-[#16A34A] ring-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30',
  cancelled:
    'bg-rose-50 text-[#EF4444] ring-rose-200/80 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/30',
  pending:
    'bg-amber-50 text-amber-700 ring-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30',
};

export const StatusBadge = ({ status }) => {
  const style =
    STATUS_STYLES[status] ||
    'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700';

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ring-1 ring-inset ${style}`}
    >
      {status}
    </span>
  );
};
