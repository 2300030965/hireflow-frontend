import { AlertTriangle } from 'lucide-react';
import { AnimatedModal } from './AnimatedModal';
import { AnimatedButton } from './AnimatedButton';

export const ConfirmModal = ({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  loading = false,
  onConfirm,
  onCancel,
}) => {
  return (
    <AnimatedModal open={open} onClose={loading ? undefined : onCancel} maxWidth="max-w-md" showCloseButton>
      <div className="flex items-start gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
            variant === 'danger'
              ? 'bg-rose-100 text-[#EF4444] dark:bg-rose-500/20'
              : 'bg-indigo-100 text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300'
          }`}
        >
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#111827] dark:text-white">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{message}</p>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <AnimatedButton variant="secondary" onClick={onCancel} disabled={loading}>
          {cancelLabel}
        </AnimatedButton>
        <AnimatedButton
          variant={variant === 'danger' ? 'danger' : 'primary'}
          onClick={onConfirm}
          loading={loading}
        >
          {loading ? 'Processing...' : confirmLabel}
        </AnimatedButton>
      </div>
    </AnimatedModal>
  );
};
