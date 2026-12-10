import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Briefcase, MapPin, DollarSign, Award, Layers } from 'lucide-react';
import { jobService } from '../services/jobService';
import { savedJobService } from '../services/savedJobService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { JobCard } from '../components/JobCard';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { EmptyState } from '../components/EmptyState';
import { Pagination } from '../components/Pagination';
import { staggerContainer, fadeUp } from '../utils/animations';

const CATEGORY_OPTIONS = [
  'All Categories',
  'Software Development',
  'Data Science',
  'Artificial Intelligence',
  'Web Development',
  'Cloud Computing',
  'Cybersecurity',
  'Product Management',
  'UI/UX Design',
];

export const JobsPage = () => {
  const { user, isAuthenticated } = useAuth();
  const { showSuccess, showError } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    jobType: searchParams.get('jobType') || 'all',
    workMode: searchParams.get('workMode') || 'all',
    location: searchParams.get('location') || '',
    sort: searchParams.get('sort') || 'newest',
    page: parseInt(searchParams.get('page'), 10) || 1,
  });

  const [extraFilters, setExtraFilters] = useState({
    category: 'All Categories',
    experience: 'all',
    salaryQuery: '',
  });
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [jobs, setJobs] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [savedJobIds, setSavedJobIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { jobs: jobList, meta: paginationMeta } = await jobService.getJobs({
        ...filters,
        limit: 9,
      });
      setJobs(jobList || []);
      setMeta(paginationMeta || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      setError(err.message || 'Failed to load jobs.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchSavedJobs = useCallback(async () => {
    if (!isAuthenticated || user?.role !== 'applicant') {
      setSavedJobIds(new Set());
      return;
    }
    try {
      const saved = await savedJobService.getSavedJobs();
      setSavedJobIds(new Set(saved.map((item) => item.jobId?._id || item.jobId)));
    } catch (_err) {
      // Ignore silent saved-jobs failure
    }
  }, [isAuthenticated, user?.role]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  useEffect(() => {
    fetchSavedJobs();
  }, [fetchSavedJobs]);

  const handleFilterChange = (key, value) => {
    const updated = { ...filters, [key]: value, page: 1 };
    setFilters(updated);
    const params = {};
    Object.entries(updated).forEach(([k, v]) => {
      if (v && v !== 'all' && !(k === 'page' && v === 1)) {
        params[k] = String(v);
      }
    });
    setSearchParams(params);
  };

  const handleToggleSave = async (jobId) => {
    try {
      if (savedJobIds.has(jobId)) {
        await savedJobService.removeSavedJob(jobId);
        setSavedJobIds((prev) => {
          const next = new Set(prev);
          next.delete(jobId);
          return next;
        });
        showSuccess('Removed job from saved list.');
      } else {
        await savedJobService.saveJob(jobId);
        setSavedJobIds((prev) => new Set(prev).add(jobId));
        showSuccess('Job saved to your dashboard!');
      }
    } catch (err) {
      showError(err.message || 'Could not update saved job.');
    }
  };

  const resetFilters = () => {
    setFilters({ search: '', jobType: 'all', workMode: 'all', location: '', sort: 'newest', page: 1 });
    setExtraFilters({ category: 'All Categories', experience: 'all', salaryQuery: '' });
    setSearchParams({});
  };

  const displayedJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (extraFilters.category !== 'All Categories') {
        const hay = `${job.title} ${job.description} ${(job.skills || []).join(' ')}`.toLowerCase();
        const needle = extraFilters.category.toLowerCase();
        if (!hay.includes(needle) && !needle.split(' ').some((w) => w.length > 3 && hay.includes(w))) {
          return false;
        }
      }
      if (extraFilters.experience !== 'all') {
        const expText = (job.experience || '').toLowerCase();
        if (extraFilters.experience === 'entry' && !/(0|1|intern|entry|fresher|junior)/.test(expText)) {
          return false;
        }
        if (extraFilters.experience === 'mid' && !/(2|3|4|mid)/.test(expText)) {
          return false;
        }
        if (extraFilters.experience === 'senior' && !/(5|6|7|8|senior|lead)/.test(expText)) {
          return false;
        }
      }
      if (extraFilters.salaryQuery.trim()) {
        const sal = (job.salaryOrStipend || '').toLowerCase();
        if (!sal.includes(extraFilters.salaryQuery.trim().toLowerCase())) {
          return false;
        }
      }
      return true;
    });
  }, [jobs, extraFilters]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="mb-8 flex flex-wrap items-end justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#111827] via-[#1E1B4B] to-[#5145CD] p-6 text-white shadow-soft sm:p-8"
      >
        <div>
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-200">
            Live Opportunities
          </span>
          <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">Browse Jobs &amp; Internships</h1>
          <p className="mt-1.5 max-w-2xl text-sm text-indigo-100">
            Search by role, company, skills, location, work mode, experience, or stipend.
          </p>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 text-right backdrop-blur">
          <p className="text-xs text-indigo-200">Matching Listings</p>
          <p className="text-xl font-extrabold">{meta.total ?? displayedJobs.length}</p>
        </div>
      </motion.div>

      {/* Primary & Advanced Filters */}
      <div className="card mb-8 p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              placeholder="Search job title, company, or skill..."
              className="input-field pl-10"
              aria-label="Search jobs"
            />
          </div>

          <select
            value={filters.jobType}
            onChange={(e) => handleFilterChange('jobType', e.target.value)}
            className="input-field"
            aria-label="Filter by job type"
          >
            <option value="all">All Job Types</option>
            <option value="full-time">Full-Time</option>
            <option value="internship">Internship</option>
            <option value="part-time">Part-Time</option>
            <option value="contract">Contract</option>
          </select>

          <select
            value={filters.workMode}
            onChange={(e) => handleFilterChange('workMode', e.target.value)}
            className="input-field"
            aria-label="Filter by work mode"
          >
            <option value="all">All Work Modes</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">On-site</option>
          </select>

          <select
            value={filters.sort}
            onChange={(e) => handleFilterChange('sort', e.target.value)}
            className="input-field"
            aria-label="Sort jobs"
          >
            <option value="newest">Newest First</option>
            <option value="deadline">Earliest Deadline</option>
            <option value="popular">Most Applied</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                placeholder="City or remote..."
                aria-label="Filter by location"
                className="rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-800 transition focus:border-[#5145CD] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#5145CD]" />
              {showAdvanced ? 'Hide Filters' : 'More Filters'}
            </button>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-[#5145CD] hover:underline dark:text-indigo-400"
          >
            Reset Filters
          </button>
        </div>

        <AnimatePresence>
          {showAdvanced && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden"
            >
              <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:grid-cols-3">
                <div className="relative">
                  <Layers className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <select
                    value={extraFilters.category}
                    onChange={(e) => setExtraFilters({ ...extraFilters, category: e.target.value })}
                    className="input-field pl-9"
                    aria-label="Filter by category"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <Award className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <select
                    value={extraFilters.experience}
                    onChange={(e) => setExtraFilters({ ...extraFilters, experience: e.target.value })}
                    className="input-field pl-9"
                    aria-label="Filter by experience"
                  >
                    <option value="all">All Experience Levels</option>
                    <option value="entry">Entry / Intern (0-1 yrs)</option>
                    <option value="mid">Mid-Level (2-4 yrs)</option>
                    <option value="senior">Senior (5+ yrs)</option>
                  </select>
                </div>

                <div className="relative">
                  <DollarSign className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={extraFilters.salaryQuery}
                    onChange={(e) => setExtraFilters({ ...extraFilters, salaryQuery: e.target.value })}
                    placeholder="Stipend or salary keyword (e.g. $30, 100k)"
                    aria-label="Filter by stipend or salary"
                    className="input-field pl-9"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-[#EF4444] dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-300">
          {error}
        </div>
      )}

      {loading ? (
        <SkeletonLoader count={6} />
      ) : displayedJobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No matching jobs found"
          description="Try broadening your search terms or clearing the active filters."
          action={
            <button type="button" onClick={resetFilters} className="btn-secondary">
              Clear Filters
            </button>
          }
        />
      ) : (
        <>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {displayedJobs.map((job) => (
              <JobCard
                key={job._id}
                job={job}
                stagger
                showSaveButton={user?.role === 'applicant'}
                isSaved={savedJobIds.has(job._id)}
                onToggleSave={handleToggleSave}
              />
            ))}
          </motion.div>
          <Pagination
            page={meta.page}
            totalPages={meta.totalPages}
            total={meta.total}
            onPageChange={(nextPage) => setFilters((prev) => ({ ...prev, page: nextPage }))}
          />
        </>
      )}
    </div>
  );
};
