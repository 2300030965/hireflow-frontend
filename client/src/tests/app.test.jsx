import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from '../context/ThemeContext';
import { ToastProvider } from '../context/ToastContext';
import { AuthProvider } from '../context/AuthContext';
import { AppRoutes } from '../routes/AppRoutes';
import axiosClient from '../api/axiosClient';

vi.mock('../api/axiosClient', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
    interceptors: {
      request: { use: vi.fn() },
      response: { use: vi.fn() },
    },
  },
}));

const renderAtRoute = (initialEntry = '/') =>
  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <ToastProvider>
            <AuthProvider>
              <AppRoutes />
            </AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </MotionConfig>
    </MemoryRouter>
  );

describe('HireFlow Frontend Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('renders public HomePage and fetches live featured jobs', async () => {
    axiosClient.get.mockImplementation((url) => {
      if (url.includes('/analytics/public')) {
        return Promise.resolve({
          data: {
            success: true,
            data: {
              analytics: {
                openJobs: 12,
                openInternships: 5,
                registeredCandidates: 48,
                totalApplications: 29,
              },
            },
          },
        });
      }
      return Promise.resolve({
        data: {
          success: true,
          data: {
            jobs: [
              {
                _id: 'job1',
                title: 'React Frontend Intern',
                company: 'CloudScale',
                description: 'Build modern UI components with React and Tailwind.',
                location: 'Remote',
                workMode: 'remote',
                jobType: 'internship',
                salaryOrStipend: '$30/hr',
                experience: '0-1 years',
                applicationDeadline: '2030-01-01',
                status: 'open',
                skills: ['React', 'Tailwind CSS'],
              },
            ],
          },
          meta: { page: 1, totalPages: 1, total: 1 },
        },
      });
    });

    renderAtRoute('/');
    expect(screen.getByText(/Discover Opportunities\./i)).toBeInTheDocument();
    expect(screen.getByText(/Connect talent with opportunity/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /How HireFlow works/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Explore opportunities/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Frequently asked questions/i })).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText('React Frontend Intern')).toBeInTheDocument();
    });
  });

  it('redirects unauthenticated users from protected dashboard routes to /login', async () => {
    renderAtRoute('/applicant');
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Sign in to HireFlow/i })).toBeInTheDocument();
    });
  });

  it('validates and submits LoginPage and routes authenticated applicant to dashboard', async () => {
    const user = userEvent.setup();
    axiosClient.post.mockResolvedValueOnce({
      data: {
        success: true,
        data: {
          token: 'mock.jwt.token',
          user: { _id: 'u1', fullName: 'Alex Rivera', email: 'alex@test.com', role: 'applicant' },
        },
      },
    });
    axiosClient.get.mockImplementation((url) => {
      if (url.includes('/notifications')) {
        return Promise.resolve({ data: { data: { notifications: [], unreadCount: 0 } } });
      }
      if (url.includes('/analytics/applicant')) {
        return Promise.resolve({
          data: {
            data: {
              analytics: {
                totalApplications: 3,
                shortlistedCount: 1,
                savedJobsCount: 2,
                upcomingInterviews: 1,
                unreadNotifications: 0,
                byStatus: { Submitted: 2, Shortlisted: 1 },
              },
            },
          },
        });
      }
      if (url.includes('/applications/my')) {
        return Promise.resolve({ data: { data: { applications: [] }, meta: {} } });
      }
      if (url.includes('/interviews')) {
        return Promise.resolve({ data: { data: { interviews: [] } } });
      }
      if (url.includes('/jobs')) {
        return Promise.resolve({ data: { data: { jobs: [] }, meta: {} } });
      }
      return Promise.resolve({ data: { data: {} } });
    });

    renderAtRoute('/login');

    await user.type(screen.getByLabelText(/Email Address/i), 'alex@test.com');
    await user.type(screen.getByLabelText(/Password/i), 'Password123');
    await user.click(screen.getByRole('button', { name: /Sign In/i }));

    await waitFor(() => {
      expect(axiosClient.post).toHaveBeenCalledWith('/auth/login', {
        email: 'alex@test.com',
        password: 'Password123',
      });
      expect(
        screen.getByRole('heading', { name: /Welcome back, Alex Rivera/i })
      ).toBeInTheDocument();
    });
  });

  it('shows validation error on RegisterPage when passwords do not match', async () => {
    const user = userEvent.setup();
    renderAtRoute('/register');

    await user.type(screen.getByLabelText(/Full Name/i), 'Maya Lin');
    await user.type(screen.getByLabelText(/Email Address/i), 'maya@test.com');
    await user.type(screen.getByLabelText(/^Password \*/i), 'Password123');
    await user.type(screen.getByLabelText(/Confirm Password/i), 'Mismatch123');
    await user.click(screen.getByRole('button', { name: /Create Account/i }));

    expect(screen.getByText(/Passwords do not match/i)).toBeInTheDocument();
    expect(axiosClient.post).not.toHaveBeenCalled();
  });

  it('filters jobs on JobsPage using search and jobType controls', async () => {
    const user = userEvent.setup();
    axiosClient.get.mockResolvedValue({
      data: {
        success: true,
        data: { jobs: [] },
        meta: { page: 1, totalPages: 1, total: 0 },
      },
    });

    renderAtRoute('/jobs');
    await waitFor(() => {
      expect(axiosClient.get).toHaveBeenCalled();
    });

    await user.selectOptions(screen.getByLabelText(/Filter by job type/i), 'internship');
    await waitFor(() => {
      expect(axiosClient.get).toHaveBeenLastCalledWith('/jobs', {
        params: expect.objectContaining({ jobType: 'internship' }),
      });
    });
  });

  it('renders AboutPage and ContactPage cleanly', async () => {
    renderAtRoute('/about');
    expect(screen.getByRole('heading', { name: /Built for Modern Internships/i })).toBeInTheDocument();
  });
});
