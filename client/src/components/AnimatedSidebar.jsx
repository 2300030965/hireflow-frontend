import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, LogOut, X } from 'lucide-react';

export const AnimatedSidebar = ({
  navItems,
  user,
  unreadCount,
  sidebarOpen,
  onCloseMobile,
  onLogout,
}) => {
  const renderLinks = (isMobile = false) => (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isNotif = item.label === 'Notifications';
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={isMobile ? onCloseMobile : undefined}
            className={({ isActive }) =>
              `group relative flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? 'text-[#5145CD] dark:text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-[#111827] dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && !isMobile && (
                  <motion.span
                    layoutId="sidebar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#5145CD]/12 via-[#8B5CF6]/10 to-[#06B6D4]/10 ring-1 ring-[#5145CD]/20 dark:from-[#5145CD]/30 dark:to-[#8B5CF6]/20 dark:ring-[#8B5CF6]/30"
                  />
                )}
                {isActive && isMobile && (
                  <span className="absolute inset-0 rounded-xl bg-indigo-50 dark:bg-indigo-500/20" />
                )}
                <span className="relative z-10 flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? 'text-[#5145CD] dark:text-[#8B5CF6]' : ''
                    }`}
                  />
                  {item.label}
                </span>
                {isNotif && unreadCount > 0 && (
                  <motion.span
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="relative z-10 rounded-full bg-gradient-to-r from-[#5145CD] to-[#8B5CF6] px-2 py-0.5 text-[11px] font-bold text-white shadow-sm"
                  >
                    {unreadCount}
                  </motion.span>
                )}
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );

  const userFooter = (
    <div className="border-t border-slate-200/80 p-4 dark:border-slate-800">
      <div className="mb-3 flex items-center gap-3 rounded-xl bg-[#F1F5F9] p-2.5 dark:bg-slate-800/80">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#5145CD] to-[#8B5CF6] text-xs font-bold text-white shadow-sm">
          {user?.fullName?.[0]?.toUpperCase() || 'U'}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-[#111827] dark:text-white">
            {user?.fullName}
          </p>
          <p className="truncate text-xs capitalize text-slate-500 dark:text-slate-400">
            {user?.role} · {user?.email}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onLogout}
        className="btn-secondary w-full justify-center py-2 text-[#EF4444] hover:border-rose-200 hover:bg-rose-50 dark:hover:border-rose-500/30 dark:hover:bg-rose-950/30"
      >
        <LogOut className="h-4 w-4" />
        Sign Out
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900 lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-slate-200/80 px-5 dark:border-slate-800">
          <Link to="/" className="group flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#5145CD] to-[#8B5CF6] text-white shadow-sm transition-transform group-hover:scale-105">
              <Briefcase className="h-4 w-4" />
            </div>
            <span className="text-lg font-bold text-[#111827] dark:text-white">HireFlow</span>
          </Link>
        </div>
        {renderLinks(false)}
        {userFooter}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-slate-900/55 backdrop-blur-xs"
              onClick={onCloseMobile}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex w-72 flex-col bg-white shadow-2xl dark:bg-slate-900"
            >
              <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
                <Link to="/" onClick={onCloseMobile} className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#5145CD] to-[#8B5CF6] text-white">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <span className="text-lg font-bold text-[#111827] dark:text-white">HireFlow</span>
                </Link>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                  aria-label="Close sidebar"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderLinks(true)}
              {userFooter}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
