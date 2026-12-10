import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Save, User, Building2, Sparkles, CheckCircle2 } from 'lucide-react';
import { userService } from '../services/userService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { AnimatedInput } from '../components/AnimatedInput';
import { AnimatedButton } from '../components/AnimatedButton';
import { CompanyAvatar } from '../components/CompanyAvatar';
import { fadeUp } from '../utils/animations';

export const ProfilePage = () => {
  const { updateAuthUser } = useAuth();
  const { showSuccess, showError } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [role, setRole] = useState('applicant');
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    headline: '',
    bio: '',
    location: '',
    skillsText: '',
    experienceYears: 0,
    education: '',
    portfolioUrl: '',
    linkedinUrl: '',
    githubUrl: '',
    resumeUrl: '',
    companyName: '',
    companyWebsite: '',
    companyDescription: '',
    designation: '',
  });

  useEffect(() => {
    let active = true;
    const loadProfile = async () => {
      try {
        const profileUser = await userService.getProfile();
        if (!active) return;
        setRole(profileUser.role);
        setForm({
          fullName: profileUser.fullName || '',
          email: profileUser.email || '',
          phone: profileUser.phone || '',
          headline: profileUser.profile?.headline || '',
          bio: profileUser.profile?.bio || '',
          location: profileUser.profile?.location || '',
          skillsText: (profileUser.profile?.skills || []).join(', '),
          experienceYears: profileUser.profile?.experienceYears || 0,
          education: profileUser.profile?.education || '',
          portfolioUrl: profileUser.profile?.portfolioUrl || '',
          linkedinUrl: profileUser.profile?.linkedinUrl || '',
          githubUrl: profileUser.profile?.githubUrl || '',
          resumeUrl: profileUser.profile?.resumeUrl || '',
          companyName: profileUser.profile?.companyName || '',
          companyWebsite: profileUser.profile?.companyWebsite || '',
          companyDescription: profileUser.profile?.companyDescription || '',
          designation: profileUser.profile?.designation || '',
        });
      } catch (err) {
        showError(err.message || 'Failed to load profile.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadProfile();
    return () => {
      active = false;
    };
  }, [showError]);

  const completionPercent = useMemo(() => {
    const baseFields = [form.fullName, form.phone, form.location, form.headline, form.bio];
    const roleFields =
      role === 'applicant'
        ? [form.skillsText, form.education, form.resumeUrl, form.portfolioUrl || form.githubUrl]
        : role === 'recruiter'
        ? [form.companyName, form.designation, form.companyWebsite, form.companyDescription]
        : [];
    const all = [...baseFields, ...roleFields];
    const filled = all.filter((val) => String(val || '').trim().length > 0).length;
    return Math.round((filled / Math.max(all.length, 1)) * 100);
  }, [form, role]);

  const parsedSkills = useMemo(
    () =>
      form.skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    [form.skillsText]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await userService.updateProfile({
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        profile: {
          headline: form.headline.trim(),
          bio: form.bio.trim(),
          location: form.location.trim(),
          skills: parsedSkills,
          experienceYears: Number(form.experienceYears) || 0,
          education: form.education.trim(),
          portfolioUrl: form.portfolioUrl.trim(),
          linkedinUrl: form.linkedinUrl.trim(),
          githubUrl: form.githubUrl.trim(),
          resumeUrl: form.resumeUrl.trim(),
          companyName: form.companyName.trim(),
          companyWebsite: form.companyWebsite.trim(),
          companyDescription: form.companyDescription.trim(),
          designation: form.designation.trim(),
        },
      });
      updateAuthUser(updated);
      showSuccess('Profile updated successfully!');
    } catch (err) {
      showError(err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <SkeletonLoader count={2} variant="list" />;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Profile Hero Header */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="card overflow-hidden"
      >
        <div className="h-24 bg-gradient-to-r from-[#111827] via-[#5145CD] to-[#06B6D4]" />
        <div className="px-6 pb-6">
          <div className="-mt-10 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <CompanyAvatar
                name={form.fullName || 'HireFlow User'}
                size="lg"
                className="h-20 w-20 rounded-2xl text-2xl ring-4 ring-white dark:ring-slate-900"
              />
              <div className="pt-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-extrabold text-[#111827] dark:text-white sm:text-2xl">
                    {form.fullName || 'Profile Settings'}
                  </h1>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold capitalize text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300">
                    {role}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {form.headline || form.email}
                </p>
              </div>
            </div>

            <div className="w-full sm:w-56">
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-[#5145CD]" />
                  Profile Completion
                </span>
                <span className="text-[#5145CD] dark:text-indigo-400">{completionPercent}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${completionPercent}%` }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-[#5145CD] via-[#8B5CF6] to-[#06B6D4]"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit} className="card space-y-6 p-6">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <User className="h-4 w-4 text-[#5145CD]" />
          <h2 className="text-base font-bold text-[#111827] dark:text-white">Personal Information</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <AnimatedInput
            id="prof-fullName"
            label="Full Name *"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          />
          <AnimatedInput
            id="prof-email"
            label="Email (Read-Only)"
            type="email"
            disabled
            className="bg-slate-100 dark:bg-slate-800/50"
            value={form.email}
          />
          <AnimatedInput
            id="prof-phone"
            label="Phone"
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <AnimatedInput
            id="prof-location"
            label="Location"
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="City, State or Remote"
          />
        </div>

        <AnimatedInput
          id="prof-headline"
          label="Headline"
          type="text"
          value={form.headline}
          onChange={(e) => setForm({ ...form, headline: e.target.value })}
          placeholder="e.g. Full-Stack MERN Developer | CS Senior"
        />

        <AnimatedInput
          id="prof-bio"
          label="Bio / Summary"
          as="textarea"
          rows={3}
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
        />

        {role === 'applicant' && (
          <div className="space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
              <h2 className="text-base font-bold text-[#111827] dark:text-white">
                Candidate Credentials &amp; Links
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <AnimatedInput
                id="prof-skills"
                label="Skills (comma-separated)"
                type="text"
                value={form.skillsText}
                onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
                placeholder="React, Node.js, MongoDB, Tailwind CSS"
              />
              <AnimatedInput
                id="prof-exp"
                label="Experience (Years)"
                type="number"
                min="0"
                max="60"
                value={form.experienceYears}
                onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
              />
              <AnimatedInput
                id="prof-edu"
                label="Education"
                type="text"
                value={form.education}
                onChange={(e) => setForm({ ...form, education: e.target.value })}
                placeholder="B.S. Computer Science"
              />
              <AnimatedInput
                id="prof-resume"
                label="Default Resume URL"
                type="text"
                value={form.resumeUrl}
                onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
              />
              <AnimatedInput
                id="prof-portfolio"
                label="Portfolio URL"
                type="text"
                value={form.portfolioUrl}
                onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
              />
              <AnimatedInput
                id="prof-github"
                label="GitHub URL"
                type="text"
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              />
            </div>

            {parsedSkills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {parsedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {role === 'recruiter' && (
          <div className="space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#5145CD]" />
              <h2 className="text-base font-bold text-[#111827] dark:text-white">
                Company &amp; Recruiter Details
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <AnimatedInput
                id="prof-companyName"
                label="Company Name"
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              />
              <AnimatedInput
                id="prof-designation"
                label="Your Designation"
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
              />
              <div className="sm:col-span-2">
                <AnimatedInput
                  id="prof-companyWebsite"
                  label="Company Website"
                  type="text"
                  value={form.companyWebsite}
                  onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2">
                <AnimatedInput
                  id="prof-companyDesc"
                  label="Company Description"
                  as="textarea"
                  rows={3}
                  value={form.companyDescription}
                  onChange={(e) => setForm({ ...form, companyDescription: e.target.value })}
                />
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
          <AnimatedButton type="submit" loading={saving}>
            {!saving && <Save className="h-4 w-4" />}
            {saving ? 'Saving...' : 'Save Profile'}
          </AnimatedButton>
        </div>
      </form>
    </div>
  );
};
