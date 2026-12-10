import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCheck } from 'lucide-react';
import { notificationService } from '../services/notificationService';
import { useToast } from '../context/ToastContext';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { EmptyState } from '../components/EmptyState';
import { AnimatedButton } from '../components/AnimatedButton';
import { staggerContainer, staggerItem } from '../utils/animations';

export const NotificationsPage = () => {
  const { showSuccess, showError } = useToast();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    try {
      const data = await notificationService.getNotifications();
      setNotifications(data.notifications || []);
      setUnreadCount(data.unreadCount || 0);
    } catch (err) {
      showError(err.message || 'Failed to load notifications.');
    } finally {
      setLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const handleMarkRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      showError(err.message);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await notificationService.markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
      showSuccess('All notifications marked as read.');
    } catch (err) {
      showError(err.message);
    }
  };

  if (loading) return <SkeletonLoader count={4} variant="list" />;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">Notifications</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {unreadCount} unread {unreadCount === 1 ? 'notification' : 'notifications'}
          </p>
        </div>
        {unreadCount > 0 && (
          <AnimatedButton variant="secondary" onClick={handleMarkAllRead}>
            <CheckCheck className="h-4 w-4" />
            Mark All as Read
          </AnimatedButton>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications yet"
          description="Updates about applications, interviews, and recruiter messages will appear here."
        />
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          {notifications.map((notif) => (
            <motion.div
              key={notif._id}
              variants={staggerItem}
              className={`card flex flex-wrap items-start justify-between gap-4 p-4 transition-colors ${
                notif.isRead
                  ? 'bg-white dark:bg-slate-900'
                  : 'border-indigo-200 bg-indigo-50/40 dark:border-indigo-500/40 dark:bg-indigo-950/30'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {!notif.isRead && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#5145CD] dark:bg-[#8B5CF6]" />
                  )}
                  <h3 className="text-sm font-bold text-[#111827] dark:text-white">{notif.title}</h3>
                  <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-semibold capitalize text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {notif.type.replace('_', ' ')}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{notif.message}</p>
                <p className="mt-2 text-xs text-slate-400">
                  {new Date(notif.createdAt).toLocaleString()}
                </p>
              </div>
              {!notif.isRead && (
                <AnimatedButton
                  variant="secondary"
                  size="sm"
                  onClick={() => handleMarkRead(notif._id)}
                >
                  Mark Read
                </AnimatedButton>
              )}
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};
