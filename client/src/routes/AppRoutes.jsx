import { Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { ProtectedRoute } from '../components/ProtectedRoute';

import { HomePage } from '../pages/HomePage';
import { AboutPage } from '../pages/AboutPage';
import { ContactPage } from '../pages/ContactPage';
import { JobsPage } from '../pages/JobsPage';
import { JobDetailsPage } from '../pages/JobDetailsPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';
import { ResetPasswordPage } from '../pages/ResetPasswordPage';
import { ProfilePage } from '../pages/ProfilePage';
import { NotificationsPage } from '../pages/NotificationsPage';
import { NotFoundPage } from '../pages/NotFoundPage';

import { ApplicantOverview } from '../dashboards/applicant/ApplicantOverview';
import { MyApplicationsPage } from '../dashboards/applicant/MyApplicationsPage';
import { SavedJobsPage } from '../dashboards/applicant/SavedJobsPage';
import { ApplicantInterviewsPage } from '../dashboards/applicant/ApplicantInterviewsPage';

import { RecruiterOverview } from '../dashboards/recruiter/RecruiterOverview';
import { RecruiterJobsPage } from '../dashboards/recruiter/RecruiterJobsPage';
import { RecruiterApplicationsPage } from '../dashboards/recruiter/RecruiterApplicationsPage';
import { RecruiterInterviewsPage } from '../dashboards/recruiter/RecruiterInterviewsPage';
import { RecruiterFollowUpsPage } from '../dashboards/recruiter/RecruiterFollowUpsPage';

import { AdminOverview } from '../dashboards/admin/AdminOverview';
import { AdminUsersPage } from '../dashboards/admin/AdminUsersPage';
import { AdminJobsPage } from '../dashboards/admin/AdminJobsPage';
import { AdminApplicationsPage } from '../dashboards/admin/AdminApplicationsPage';
import { AdminLogsPage } from '../dashboards/admin/AdminLogsPage';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/jobs/:id" element={<JobDetailsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>

      {/* Applicant Portal */}
      <Route
        path="/applicant"
        element={
          <ProtectedRoute allowedRoles={['applicant']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ApplicantOverview />} />
        <Route path="jobs" element={<JobsPage />} />
        <Route path="applications" element={<MyApplicationsPage />} />
        <Route path="saved" element={<SavedJobsPage />} />
        <Route path="interviews" element={<ApplicantInterviewsPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* Recruiter Portal */}
      <Route
        path="/recruiter"
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<RecruiterOverview />} />
        <Route path="jobs" element={<RecruiterJobsPage />} />
        <Route path="applications" element={<RecruiterApplicationsPage />} />
        <Route path="interviews" element={<RecruiterInterviewsPage />} />
        <Route path="followups" element={<RecruiterFollowUpsPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* Admin Portal */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminOverview />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="jobs" element={<AdminJobsPage />} />
        <Route path="applications" element={<AdminApplicationsPage />} />
        <Route path="logs" element={<AdminLogsPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
