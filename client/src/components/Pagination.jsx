import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatedButton } from './AnimatedButton';

export const Pagination = ({ page, totalPages, total, onPageChange }) => {
  if (!totalPages || totalPages <= 1) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-4 dark:border-slate-800">
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Page <span className="font-semibold text-[#111827] dark:text-white">{page}</span> of{' '}
        <span className="font-semibold text-[#111827] dark:text-white">{totalPages}</span>
        {typeof total === 'number' && <span className="ml-1">({total} total)</span>}
      </p>
      <div className="flex items-center gap-2">
        <AnimatedButton
          variant="secondary"
          size="sm"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </AnimatedButton>
        <AnimatedButton
          variant="secondary"
          size="sm"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </AnimatedButton>
      </div>
    </div>
  );
};
