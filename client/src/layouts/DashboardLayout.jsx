import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Bookmark,
  Calendar,
  Bell,
  User,
  Users,
  ClipboardList,
  ShieldAlert,
  CheckSquare,
  Menu,
  Search,
  Sun,
  Moon,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { notificationService } from '../services/notificationService';
import { AnimatedSidebar } from '../components/AnimatedSidebar';
import { PageTransition } from '../components/PageTransition';

const NAV_BY_ROLE = {
  applicant: [
    { to: '/applicant', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/applicant/jobs', label: 'Browse Jobs', icon: Search },
    { to: '/applicant/applications', label: 'My Applications', icon: FileText },
    { to: '/applicant/saved', label: 'Saved Jobs', icon: Bookmark },
    { to: '/applicant/interviews', label: 'Interviews', icon: Calendar },
    { to: '/applicant/notifications', label: 'Notifications', icon: Bell },
    { to: '/applicant/profile', label: 'My Profile', icon: User },
  ],
  recruiter: [
    { to: '/recruiter', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/recruiter/jobs', label: 'My Jobs', icon: Briefcase },
    { to: '/recruiter/applications', label: 'Candidates & Apps', icon: FileText },
    { to: '/recruiter/interviews', label: 'Interviews', icon: Calendar },
    { to: '/recruiter/followups', label: 'Follow-ups', icon: CheckSquare },
    { to: '/recruiter/notifications', label: 'Notifications', icon: Bell },
    { to: '/recruiter/profile', label: 'Profile', icon: User },
  ],
  admin: [
    { to: '/admin', label: 'System Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/users', label: 'User Management', icon: Users },
    { to: '/admin/jobs', label: 'Job Moderation', icon: Briefcase },
    { to: '/admin/applications', label: 'Applications', icon: ClipboardList },
    { to: '/admin/logs', label: 'Admin Audit Logs', icon: ShieldAlert },
    { to: '/admin/notifications', label: 'Notifications', icon: Bell },
    { to: '/admin/profile', label: 'Admin Profile', icon: User },
  ],
};

export const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = NAV_BY_ROLE[user?.role] || [];

  useEffect(() => {
    let active = true;
    const fetchUnread = async () => {
      try {
        const res = await notificationService.getNotifications({ unreadOnly: 'true' });
        if (active) setUnreadCount(res.unreadCount || 0);
      } catch (_err) {
        // Silently ignore transient unread count failures
      }
    };
    fetchUnread();
    return () => {
      active = false;
    };
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      <AnimatedSidebar
        navItems={navItems}
        user={user}
        unreadCount={unreadCount}
        sidebarOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="rounded-lg bg-gradient-to-r from-[#5145CD]/10 to-[#8B5CF6]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5145CD] ring-1 ring-[#5145CD]/20 dark:from-[#5145CD]/25 dark:to-[#8B5CF6]/25 dark:text-indigo-300">
              {user?.role} Portal
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/jobs"
              className="rounded-xl px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-[#5145CD] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              Public Jobs
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link
              to={`/${user?.role}/notifications`}
              className="relative rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              title="Notifications"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              <AnimatePresence>
                {unreadCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute right-1.5 top-1.5 flex h-2.5 w-2.5"
                  >
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EF4444] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <PageTransition key={location.pathname}>
              <Outlet />
            </PageTransition>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
