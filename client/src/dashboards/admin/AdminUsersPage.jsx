import { useCallback, useEffect, useState } from 'react';
import { Search, Users } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { EmptyState } from '../../components/EmptyState';
import { StatusBadge } from '../../components/StatusBadge';
import { Pagination } from '../../components/Pagination';
import { ConfirmModal } from '../../components/ConfirmModal';
import { AnimatedButton } from '../../components/AnimatedButton';
import { CompanyAvatar } from '../../components/CompanyAvatar';

export const AdminUsersPage = () => {
  const { user: currentAdmin } = useAuth();
  const { showSuccess, showError } = useToast();

  const [users, setUsers] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [filters, setFilters] = useState({ role: 'all', status: 'all', search: '', page: 1 });
  const [loading, setLoading] = useState(true);

  const [statusTarget, setStatusTarget] = useState(null);
  const [updating, setUpdating] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.getUsers({ ...filters, limit: 10 });
      setUsers(res.users);
      setMeta(res.meta);
    } catch (err) {
      showError(err.message || 'Failed to load users.');
    } finally {
      setLoading(false);
    }
  }, [filters, showError]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleConfirmStatusChange = async () => {
    if (!statusTarget) return;
    setUpdating(true);
    try {
      await adminService.updateUserStatus(statusTarget.user._id, statusTarget.nextStatus);
      showSuccess(`User account set to ${statusTarget.nextStatus}.`);
      setStatusTarget(null);
      loadUsers();
    } catch (err) {
      showError(err.message);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
          User Account Management
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Inspect applicants and recruiters, and activate or deactivate user accounts.
        </p>
      </div>

      <div className="card grid gap-3 p-4 md:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            className="input-field pl-10"
            placeholder="Search name, email, or company..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
          />
        </div>
        <select
          className="input-field"
          value={filters.role}
          onChange={(e) => setFilters({ ...filters, role: e.target.value, page: 1 })}
        >
          <option value="all">All Roles</option>
          <option value="applicant">Applicants</option>
          <option value="recruiter">Recruiters</option>
          <option value="admin">Admins</option>
        </select>
        <select
          className="input-field"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}
        >
          <option value="all">All Account Statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="suspended">Suspended</option>
        </select>
      </div>

      {loading ? (
        <SkeletonLoader count={5} variant="list" />
      ) : users.length === 0 ? (
        <EmptyState icon={Users} title="No users matched your filters" />
      ) : (
        <>
          <div className="card hidden overflow-x-auto md:block">
            <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
              <thead className="bg-[#F8FAFC] text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3.5">User</th>
                  <th className="px-4 py-3.5">Role</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Joined</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
                {users.map((u) => {
                  const isSelf = u._id === currentAdmin?._id;
                  const nextStatus = u.accountStatus === 'active' ? 'inactive' : 'active';
                  return (
                    <tr
                      key={u._id}
                      className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <CompanyAvatar name={u.fullName} size="sm" />
                          <div>
                            <p className="font-semibold text-[#111827] dark:text-white">{u.fullName}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 capitalize text-slate-700 dark:text-slate-300">
                        {u.role}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={u.accountStatus} />
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-500 dark:text-slate-400">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {isSelf ? (
                          <span className="text-xs text-slate-400">Current Admin</span>
                        ) : (
                          <AnimatedButton
                            variant="secondary"
                            size="sm"
                            onClick={() => setStatusTarget({ user: u, nextStatus })}
                            className={
                              u.accountStatus === 'active' ? 'text-[#EF4444]' : 'text-[#16A34A]'
                            }
                          >
                            {u.accountStatus === 'active' ? 'Deactivate' : 'Activate'}
                          </AnimatedButton>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="space-y-3 md:hidden">
            {users.map((u) => {
              const isSelf = u._id === currentAdmin?._id;
              const nextStatus = u.accountStatus === 'active' ? 'inactive' : 'active';
              return (
                <div key={u._id} className="card space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <CompanyAvatar name={u.fullName} size="sm" />
                      <div>
                        <p className="font-bold text-[#111827] dark:text-white">{u.fullName}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{u.email}</p>
                      </div>
                    </div>
                    <StatusBadge status={u.accountStatus} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="capitalize">{u.role} · Joined {new Date(u.createdAt).toLocaleDateString()}</span>
                    {!isSelf && (
                      <AnimatedButton
                        variant="secondary"
                        size="sm"
                        onClick={() => setStatusTarget({ user: u, nextStatus })}
                        className={u.accountStatus === 'active' ? 'text-[#EF4444]' : 'text-[#16A34A]'}
                      >
                        {u.accountStatus === 'active' ? 'Deactivate' : 'Activate'}
                      </AnimatedButton>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <Pagination
            page={meta.page}
            totalPages={meta.totalPages}
            total={meta.total}
            onPageChange={(next) => setFilters((prev) => ({ ...prev, page: next }))}
          />
        </>
      )}

      <ConfirmModal
        open={Boolean(statusTarget)}
        title="Confirm Account Status Change"
        message={`Set ${statusTarget?.user?.fullName} (${statusTarget?.user?.email}) to "${statusTarget?.nextStatus}"?`}
        confirmLabel={statusTarget?.nextStatus === 'active' ? 'Activate' : 'Deactivate'}
        variant={statusTarget?.nextStatus === 'active' ? 'primary' : 'danger'}
        loading={updating}
        onConfirm={handleConfirmStatusChange}
        onCancel={() => setStatusTarget(null)}
      />
    </div>
  );
};
