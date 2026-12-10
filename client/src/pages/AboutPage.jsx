import { Link } from 'react-router-dom';
import { Layers, Lock, Database, Server, ArrowRight, CheckCircle2 } from 'lucide-react';
import { aboutTeamImg } from '../assets/images';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { SectionReveal } from '../components/SectionReveal';
import { AnimatedCard } from '../components/AnimatedCard';

export const AboutPage = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <SectionReveal variant="slideRight">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300">
            About HireFlow
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] dark:text-white sm:text-4xl">
            Built for Modern Internships &amp; Team Hiring
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            HireFlow is a modern Recruitment &amp; Internship Management Platform engineered around a strict
            three-tier client–server–database architecture. It enables applicants, recruiters, and platform
            administrators to collaborate seamlessly without spreadsheets or fragmented email threads.
          </p>
          <div className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
            {[
              'Real-time role-based dashboards for Applicants, Recruiters, and Admins',
              'Structured interview scheduling and recruiter follow-up tracking',
              'JWT-protected REST endpoints with Mongoose schema validation',
            ].map((point) => (
              <div key={point} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>{point}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/jobs" className="btn-primary">
              Explore Open Roles
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-secondary">
              Contact Our Team
            </Link>
          </div>
        </SectionReveal>

        <SectionReveal variant="slideLeft">
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2.5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <ImageWithFallback
              src={aboutTeamImg}
              alt="Collaborative recruitment and engineering team discussing career opportunities"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </div>
        </SectionReveal>
      </div>

      <SectionReveal variant="stagger" className="mt-14 grid gap-6 md:grid-cols-2">
        <AnimatedCard stagger className="p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300">
            <Layers className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-[#111827] dark:text-white">
            1. Client Layer (React + Vite)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Provides role-tailored dashboards, responsive navigation, input validation, and real-time UI
            updates driven exclusively by REST API responses via Axios.
          </p>
        </AnimatedCard>

        <AnimatedCard stagger className="p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#16A34A] dark:bg-emerald-500/20 dark:text-emerald-300">
            <Server className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-[#111827] dark:text-white">
            2. Server Layer (Node + Express)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Enforces JWT authentication, role-based access control, ownership verification, input validation,
            rate limiting, Helmet security headers, and modular business services.
          </p>
        </AnimatedCard>

        <AnimatedCard stagger className="p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-[#F59E0B] dark:bg-amber-500/20 dark:text-amber-300">
            <Database className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-[#111827] dark:text-white">
            3. Database Layer (MongoDB Atlas)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Persists users, jobs, applications, saved jobs, interviews, follow-ups, notifications, and admin
            audit logs using indexed Mongoose schemas.
          </p>
        </AnimatedCard>

        <AnimatedCard stagger className="p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-[#EF4444] dark:bg-rose-500/20 dark:text-rose-300">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-[#111827] dark:text-white">Security by Design</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Passwords are salted and hashed with bcryptjs, database credentials remain strictly server-side,
            and every sensitive endpoint validates permissions before executing queries.
          </p>
        </AnimatedCard>
      </SectionReveal>
    </div>
  );
};
