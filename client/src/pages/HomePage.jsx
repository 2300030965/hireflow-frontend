import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  ShieldCheck,
  CalendarCheck,
  Briefcase,
  ArrowRight,
  Users,
  Bookmark,
  FileCheck2,
  Clock3,
  Building2,
  CircleHelp,
  GraduationCap,
  Code2,
  Database,
  BrainCircuit,
  Globe,
  Cloud,
  Lock,
  Layers,
  Palette,
  Sparkles,
  UserCheck,
  TrendingUp,
} from 'lucide-react';
import { jobService } from '../services/jobService';
import { analyticsService } from '../services/analyticsService';
import { JobCard } from '../components/JobCard';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { SectionReveal } from '../components/SectionReveal';
import { AnimatedCard } from '../components/AnimatedCard';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { useAuth } from '../context/AuthContext';
import { getDashboardPathByRole } from '../components/ProtectedRoute';
import {
  heroInternshipImg,
  recruiterSceneImg,
  careerGrowthImg,
} from '../assets/images';
import {
  fadeUp,
  slideLeft,
  staggerContainer,
  staggerItem,
  EASE_SMOOTH,
} from '../utils/animations';

const CATEGORIES = [
  { name: 'Software Development', icon: Code2, accent: 'from-[#5145CD] to-[#8B5CF6]' },
  { name: 'Data Science', icon: Database, accent: 'from-[#2563EB] to-[#06B6D4]' },
  { name: 'Artificial Intelligence', icon: BrainCircuit, accent: 'from-[#8B5CF6] to-[#EC4899]' },
  { name: 'Web Development', icon: Globe, accent: 'from-[#06B6D4] to-[#16A34A]' },
  { name: 'Cloud Computing', icon: Cloud, accent: 'from-[#5145CD] to-[#2563EB]' },
  { name: 'Cybersecurity', icon: Lock, accent: 'from-[#111827] to-[#5145CD]' },
  { name: 'Product Management', icon: Layers, accent: 'from-[#F59E0B] to-[#EF4444]' },
  { name: 'UI/UX Design', icon: Palette, accent: 'from-[#8B5CF6] to-[#06B6D4]' },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Create your profile',
    description: 'Set up your applicant or recruiter account with verified skills, education, and resume links.',
    icon: UserCheck,
    color: 'bg-indigo-50 text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300',
  },
  {
    step: '02',
    title: 'Discover opportunities',
    description: 'Filter live internships and full-time openings by skills, work mode, compensation, and location.',
    icon: Search,
    color: 'bg-violet-50 text-[#8B5CF6] dark:bg-violet-500/20 dark:text-violet-300',
  },
  {
    step: '03',
    title: 'Apply for internships and jobs',
    description: 'Submit tailored applications with your portfolio and cover letter in just a few clicks.',
    icon: FileCheck2,
    color: 'bg-cyan-50 text-[#06B6D4] dark:bg-cyan-500/20 dark:text-cyan-300',
  },
  {
    step: '04',
    title: 'Track your progress',
    description: 'Monitor application stage transitions, scheduled interviews, and recruiter updates in real time.',
    icon: TrendingUp,
    color: 'bg-emerald-50 text-[#16A34A] dark:bg-emerald-500/20 dark:text-emerald-300',
  },
];

export const HomePage = () => {
  const { isAuthenticated, user } = useAuth();
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [publicStats, setPublicStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let active = true;
    const fetchHomeData = async () => {
      const [jobsResult, statsResult] = await Promise.allSettled([
        jobService.getJobs({ limit: 6, sort: 'newest' }),
        analyticsService.getPublicAnalytics(),
      ]);

      if (!active) return;

      if (jobsResult.status === 'fulfilled') {
        setFeaturedJobs(jobsResult.value.jobs || []);
      } else {
        setFeaturedJobs([]);
      }

      if (statsResult.status === 'fulfilled') {
        setPublicStats(statsResult.value);
      }

      setLoading(false);
    };
    fetchHomeData();
    return () => {
      active = false;
    };
  }, []);

  const hasLiveStats =
    publicStats &&
    (publicStats.openJobs > 0 ||
      publicStats.openInternships > 0 ||
      publicStats.registeredCandidates > 0 ||
      publicStats.totalApplications > 0);

  return (
    <div className="landing-page overflow-x-clip">
      {/* Hero Section */}
      <section className="relative isolate flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-gradient-to-br from-[#111827] via-[#1E1B4B] to-[#5145CD] text-white">
        <div
          aria-hidden="true"
          className="animate-floatSlow pointer-events-none absolute -right-24 top-8 h-80 w-80 rounded-full bg-[#8B5CF6]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-floatSlow pointer-events-none absolute -bottom-28 left-6 h-80 w-80 rounded-full bg-[#06B6D4]/20 blur-3xl"
          style={{ animationDelay: '-3s' }}
        />

        <div className="relative z-10 w-full px-4 py-16 sm:px-6 lg:px-10 lg:py-24 2xl:px-16">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                className="inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-100 backdrop-blur-sm"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />
                HireFlow Recruitment &amp; Internship Platform
              </motion.span>

              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.08]"
              >
                Discover Opportunities.{' '}
                <span className="bg-gradient-to-r from-[#A5B4FC] via-[#C4B5FD] to-[#22D3EE] bg-clip-text text-transparent">
                  Build Your Future.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: EASE_SMOOTH }}
                className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
              >
                Connect talent with opportunity on HireFlow — streamline internships, full-time hiring,
                interview scheduling, and recruiter follow-ups in one role-secured platform.
              </motion.p>

              <motion.form
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2, ease: EASE_SMOOTH }}
                action="/jobs"
                className="mt-8 flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-2 shadow-xl backdrop-blur-md sm:flex-row"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    name="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search roles, skills (e.g. React, Node.js), or companies..."
                    className="w-full rounded-xl bg-white py-3 pl-11 pr-4 text-sm text-[#111827] placeholder-slate-400 transition focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                  />
                </div>
                <Link
                  to={searchTerm ? `/jobs?search=${encodeURIComponent(searchTerm)}` : '/jobs'}
                  className="btn-primary rounded-xl px-6 py-3"
                >
                  Explore Jobs
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.form>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.28, ease: EASE_SMOOTH }}
                className="mt-7 flex flex-wrap items-center gap-4"
              >
                {isAuthenticated ? (
                  <Link
                    to={getDashboardPathByRole(user.role)}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] shadow-md transition hover:-translate-y-0.5 hover:bg-indigo-50"
                  >
                    Open {user.role} Dashboard
                    <ArrowRight className="h-4 w-4 text-[#5145CD]" />
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/register"
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] shadow-md transition hover:-translate-y-0.5 hover:bg-indigo-50"
                    >
                      Get Started
                      <ArrowRight className="h-4 w-4 text-[#5145CD]" />
                    </Link>
                    <Link
                      to="/login"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      Sign In
                    </Link>
                  </>
                )}
              </motion.div>
            </div>

            <motion.div
              variants={slideLeft}
              initial="hidden"
              animate="visible"
              className="relative lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-2.5 shadow-2xl backdrop-blur-md">
                <ImageWithFallback
                  src={heroInternshipImg}
                  alt="Students and young professionals collaborating on laptops during an internship"
                  loading="eager"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
                <div className="mt-2.5 flex items-center justify-between rounded-2xl bg-[#111827]/80 px-4 py-3 text-xs backdrop-blur">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#5145CD] to-[#06B6D4] text-white">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-white">Internships &amp; Full-Time Careers</p>
                      <p className="text-slate-300">Direct tracking from application to offer</p>
                    </div>
                  </div>
                  <span className="hidden rounded-full bg-emerald-500/20 px-2.5 py-1 font-semibold text-emerald-300 sm:inline-block">
                    Live Portal
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Genuine Platform Statistics or Capability Strip */}
      <section className="border-b border-slate-200/80 bg-white py-12 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {hasLiveStats ? (
            <SectionReveal variant="stagger" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: 'Available Internships',
                  value: publicStats.openInternships,
                  icon: GraduationCap,
                  tone: 'bg-indigo-50 text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300',
                },
                {
                  label: 'Active Job Postings',
                  value: publicStats.openJobs,
                  icon: Briefcase,
                  tone: 'bg-violet-50 text-[#8B5CF6] dark:bg-violet-500/20 dark:text-violet-300',
                },
                {
                  label: 'Registered Candidates',
                  value: publicStats.registeredCandidates,
                  icon: Users,
                  tone: 'bg-cyan-50 text-[#06B6D4] dark:bg-cyan-500/20 dark:text-cyan-300',
                },
                {
                  label: 'Active Applications',
                  value: publicStats.totalApplications,
                  icon: FileCheck2,
                  tone: 'bg-emerald-50 text-[#16A34A] dark:bg-emerald-500/20 dark:text-emerald-300',
                },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    variants={staggerItem}
                    className="card flex items-center gap-4 p-5"
                  >
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${stat.tone}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-2xl font-extrabold text-[#111827] dark:text-white">
                        <AnimatedCounter value={stat.value} />
                      </p>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {stat.label}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </SectionReveal>
          ) : (
            <SectionReveal variant="stagger" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: 'Internship Discovery',
                  desc: 'Curated student & early-career roles with transparent stipends.',
                  icon: GraduationCap,
                },
                {
                  title: 'Full-Time Hiring',
                  desc: 'Structured pipelines for engineering, product, and design teams.',
                  icon: Briefcase,
                },
                {
                  title: 'Live Application Tracking',
                  desc: 'Clear stage transitions from submission through interview.',
                  icon: FileCheck2,
                },
                {
                  title: 'Role-Secured Workspaces',
                  desc: 'Dedicated portals for applicants, recruiters, and admins.',
                  icon: ShieldCheck,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.title} variants={staggerItem} className="card p-5">
                    <Icon className="h-5 w-5 text-[#5145CD] dark:text-[#8B5CF6]" />
                    <h3 className="mt-3 text-sm font-bold text-[#111827] dark:text-white">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </SectionReveal>
          )}
        </div>
      </section>

      {/* Explore Opportunities by Type + Latest Live Openings */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#5145CD] dark:text-[#8B5CF6]">
                Find your next move
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#111827] dark:text-white sm:text-3xl">
                Explore opportunities
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                Browse live internships and full-time openings persisted directly in MongoDB.
              </p>
            </div>
            <Link to="/jobs" className="btn-secondary">
              View All Opportunities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </SectionReveal>

          <SectionReveal variant="stagger" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: 'Full-time roles', query: 'jobType=full-time', description: 'Build your next career chapter.' },
              { label: 'Internships', query: 'jobType=internship', description: 'Gain hands-on industry experience.' },
              { label: 'Part-time roles', query: 'jobType=part-time', description: 'Flexible work that fits your schedule.' },
              { label: 'Contract work', query: 'jobType=contract', description: 'Deliver focused high-impact projects.' },
              { label: 'Remote roles', query: 'workMode=remote', description: 'Work seamlessly from anywhere.' },
            ].map((type) => (
              <motion.div key={type.query} variants={staggerItem}>
                <Link
                  to={`/jobs?${type.query}`}
                  className="card-interactive group flex h-full flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#5145CD] transition-colors group-hover:bg-gradient-to-br group-hover:from-[#5145CD] group-hover:to-[#8B5CF6] group-hover:text-white dark:bg-indigo-500/20 dark:text-indigo-300">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-semibold text-[#111827] group-hover:text-[#5145CD] dark:text-white dark:group-hover:text-[#8B5CF6]">
                      {type.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {type.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#5145CD] dark:text-indigo-400">
                    Browse roles <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </SectionReveal>

          {/* Latest Live Jobs */}
          <div className="mt-12">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-[#111827] dark:text-white">Featured Opportunities</h3>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                  Latest active job &amp; internship postings from verified recruiters.
                </p>
              </div>
              <Link to="/jobs" className="text-sm font-semibold text-[#5145CD] hover:underline dark:text-indigo-400">
                Explore All →
              </Link>
            </div>

            {loading ? (
              <SkeletonLoader count={3} />
            ) : featuredJobs.length === 0 ? (
              <div className="card border-dashed p-10 text-center">
                <Users className="mx-auto h-9 w-9 text-slate-400" />
                <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  No open jobs posted yet. Register as a recruiter to publish the first opportunity!
                </p>
              </div>
            ) : (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {featuredJobs.map((job) => (
                  <JobCard key={job._id} job={job} stagger />
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="border-y border-slate-200/80 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#5145CD] dark:text-[#8B5CF6]">
              Explore by Domain
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#111827] dark:text-white sm:text-3xl">
              Popular Career &amp; Internship Categories
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Jump straight into the technical and product disciplines hiring right now.
            </p>
          </SectionReveal>

          <SectionReveal variant="stagger" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              return (
                <motion.div key={category.name} variants={staggerItem}>
                  <Link
                    to={`/jobs?search=${encodeURIComponent(category.name)}`}
                    className="card-interactive group flex items-center gap-4 p-4"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent} text-white shadow-sm transition-transform duration-200 group-hover:scale-105`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-[#111827] group-hover:text-[#5145CD] dark:text-white dark:group-hover:text-[#8B5CF6]">
                        {category.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Explore openings →</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </SectionReveal>
        </div>
      </section>

      {/* How HireFlow Works */}
      <section className="bg-[#F1F5F9]/70 py-16 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#5145CD] dark:text-[#8B5CF6]">
              Simple Workflow
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#111827] dark:text-white sm:text-3xl">
              How HireFlow works
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Move smoothly from profile creation to offer acceptance with transparent stage tracking.
            </p>
          </SectionReveal>

          <SectionReveal variant="stagger" className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <AnimatedCard key={item.step} stagger className="relative p-6">
                  <span className="absolute right-5 top-5 text-xs font-extrabold text-slate-300 dark:text-slate-700">
                    {item.step}
                  </span>
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#111827] dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </AnimatedCard>
              );
            })}
          </SectionReveal>
        </div>
      </section>

      {/* Why Choose HireFlow */}
      <section className="bg-white py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <SectionReveal variant="slideRight">
              <p className="text-xs font-bold uppercase tracking-widest text-[#5145CD] dark:text-[#8B5CF6]">
                Why Choose HireFlow
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#111827] dark:text-white sm:text-3xl">
                Purpose-Built Portals for Applicants, Recruiters &amp; Admins
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Every role receives tailored tools backed by RESTful Express APIs and MongoDB persistence —
                eliminating scattered spreadsheets and email threads.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Search,
                    title: 'Smart Job Discovery',
                    desc: 'Filter by category, work mode, experience, and compensation.',
                  },
                  {
                    icon: Bookmark,
                    title: 'Bookmark & Apply',
                    desc: 'Save promising roles and track live status timelines.',
                  },
                  {
                    icon: CalendarCheck,
                    title: 'Interview Scheduling',
                    desc: 'Coordinate video, phone, or on-site rounds effortlessly.',
                  },
                  {
                    icon: Clock3,
                    title: 'Follow-Up Reminders',
                    desc: 'Keep recruiter follow-up tasks and deadlines on track.',
                  },
                ].map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.title}
                      className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <Icon className="h-5 w-5 text-[#5145CD] dark:text-[#8B5CF6]" />
                      <h3 className="mt-2.5 text-sm font-bold text-[#111827] dark:text-white">
                        {feat.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {feat.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </SectionReveal>

            <SectionReveal variant="slideLeft" className="grid gap-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                <ImageWithFallback
                  src={recruiterSceneImg}
                  alt="HireFlow recruiter workspace showing candidate profile and interview scheduling"
                  className="w-full rounded-xl object-contain"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="card flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#111827] dark:text-white">Recruiter Suite</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Pipeline, interviews &amp; follow-ups</p>
                  </div>
                </div>
                <div className="card flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#16A34A] dark:bg-emerald-500/20 dark:text-emerald-300">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#111827] dark:text-white">Admin Governance</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Audit trails &amp; moderation</p>
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Demonstration Testimonials Layout (Explicitly labeled as sample layout) */}
      <section className="border-y border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <SectionReveal variant="slideRight" className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-500/30">
                Sample Demonstration Layout
              </span>
              <h2 className="mt-3 text-2xl font-bold text-[#111827] dark:text-white sm:text-3xl">
                Designed for Clear Candidate &amp; Recruiter Communication
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Below is a clearly labeled demonstration showcase illustrating how verified candidate and
                recruiter stories appear once collected on your deployment.
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                <ImageWithFallback
                  src={careerGrowthImg}
                  alt="Career growth progress illustration"
                  className="w-full rounded-xl object-contain"
                />
              </div>
            </SectionReveal>

            <SectionReveal variant="stagger" className="grid gap-5 md:grid-cols-2 lg:col-span-7">
              {[
                {
                  role: 'Sample Student Workflow',
                  quote:
                    'Keeping saved internships, resume links, and upcoming interview times in one dashboard eliminates missed recruiter updates.',
                  tag: 'Demonstration Example · Applicant View',
                },
                {
                  role: 'Sample Recruiter Workflow',
                  quote:
                    'Filtering candidates by verified skills and scheduling interviews directly from the review queue speeds up campus hiring.',
                  tag: 'Demonstration Example · Recruiter View',
                },
              ].map((item) => (
                <AnimatedCard key={item.role} stagger className="flex flex-col justify-between p-6">
                  <div>
                    <span className="inline-block rounded-md bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300">
                      {item.tag}
                    </span>
                    <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <p className="mt-5 border-t border-slate-100 pt-3 text-xs font-bold text-[#111827] dark:border-slate-800 dark:text-white">
                    {item.role}
                  </p>
                </AnimatedCard>
              ))}
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center">
            <CircleHelp className="mx-auto h-8 w-8 text-[#5145CD] dark:text-[#8B5CF6]" />
            <h2 className="mt-3 text-2xl font-bold text-[#111827] dark:text-white sm:text-3xl">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              A few quick answers to help you get started with HireFlow.
            </p>
          </SectionReveal>

          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {[
              {
                q: 'How do I find open jobs and internships?',
                a: 'Visit Browse Jobs to search by title, company, skill, location, employment type, or work mode.',
              },
              {
                q: 'Can I save a role and return to it later?',
                a: 'Applicants can save openings and find them later in the Saved Jobs area of their dashboard.',
              },
              {
                q: 'How can my company post a role?',
                a: 'Create a recruiter account to access the workspace for publishing jobs and coordinating interviews.',
              },
              {
                q: 'Where can I see application and interview updates?',
                a: 'Sign in to your applicant dashboard to review application progress and scheduled interviews.',
              },
            ].map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#111827] transition hover:text-[#5145CD] dark:text-white dark:hover:text-[#8B5CF6]">
                  {faq.q}
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#5145CD] transition-transform duration-200 group-open:rotate-90 dark:text-[#8B5CF6]" />
                </summary>
                <p className="mt-3 pr-8 text-sm leading-6 text-slate-600 dark:text-slate-400">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="bg-gradient-to-r from-[#111827] via-[#5145CD] to-[#8B5CF6] px-4 py-16 text-center text-white sm:px-6 lg:px-10">
        <SectionReveal>
          <h2 className="text-2xl font-bold sm:text-3xl">Your next opportunity starts here</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-indigo-100 sm:text-base">
            Browse open roles or create an account to start managing your hiring journey with HireFlow.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#5145CD] shadow-md transition hover:-translate-y-0.5 hover:bg-indigo-50"
            >
              Explore Jobs
              <ArrowRight className="h-4 w-4" />
            </Link>
            {!isAuthenticated && (
              <Link
                to="/register"
                className="inline-flex items-center rounded-xl border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Get Started
              </Link>
            )}
          </div>
        </SectionReveal>
      </section>
    </div>
  );
};
