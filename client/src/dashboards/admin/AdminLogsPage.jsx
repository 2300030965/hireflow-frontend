import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { EmptyState } from '../../components/EmptyState';
import { Pagination } from '../../components/Pagination';
import { AnimatedCard } from '../../components/AnimatedCard';
import { staggerContainer } from '../../utils/animations';

export const AdminLogsPage = () => {
  const { showError } = useToast();
  const [logs, setLogs] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.getLogs({ page, limit: 15 });
      setLogs(res.logs);
      setMeta(res.meta);
    } catch (err) {
      showError(err.message || 'Failed to load admin logs.');
    } finally {
      setLoading(false);
    }
  }, [page, showError]);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
          Administrative Activity Logs
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Immutable audit trail of account status updates and job moderation events.
        </p>
      </div>

      {loading ? (
        <SkeletonLoader count={5} variant="list" />
      ) : logs.length === 0 ? (
        <EmptyState
          icon={ShieldAlert}
          title="No audit events yet"
          description="Actions taken by administrators will be logged here."
        />
      ) : (
        <>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-3"
          >
            {logs.map((log) => (
              <AnimatedCard
                key={log._id}
                stagger
                interactive={false}
                className="flex flex-wrap items-start justify-between gap-4 p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300">
                      {log.action}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Target: {log.targetType}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200">{log.description}</p>
                </div>
                <div className="text-right text-xs text-slate-500 dark:text-slate-400">
                  <p className="font-semibold text-slate-700 dark:text-slate-200">
                    {log.adminId?.fullName}
                  </p>
                  <p>{new Date(log.createdAt).toLocaleString()}</p>
                </div>
              </AnimatedCard>
            ))}
          </motion.div>
          <Pagination page={meta.page} totalPages={meta.totalPages} total={meta.total} onPageChange={setPage} />
        </>
      )}
    </div>
  );
};
