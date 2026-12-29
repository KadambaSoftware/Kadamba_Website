import { useState } from 'react';
import { Dialog, DialogContent, IconButton } from '@mui/material';
import { MapPin, Clock, Briefcase, X, CheckCircle2 } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FadeIn } from '../components/animations/MotionPrimitives';
import { PrimaryButton, SecondaryButton } from '../components/buttons/Buttons';
import CareerApplicationForm from '../components/forms/CareerApplicationForm';
import { OPEN_ROLES, CULTURE_PILLARS } from '../data/careers';

const JOB_CATEGORIES = ['All', 'Engineering', 'AI & Data', 'Design'];

export default function CareersPage() {
  useDocumentTitle(
    'Careers',
    'Join Kadamba Software Private Limited—explore company culture, job categories, and apply with your PDF resume.'
  );
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [detailRole, setDetailRole] = useState(null);
  const [applyingRole, setApplyingRole] = useState(null);

  const filteredRoles =
    categoryFilter === 'All'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((r) => r.category === categoryFilter);

  const handleOpenApply = (role) => {
    setDetailRole(null);
    setApplyingRole(role);
  };

  return (
    <>
      {/* Clean Typographic Header (no eyebrow card background) */}
      <section className="border-b border-[#E5E7EB] bg-white pt-[clamp(6.5rem,12vw,9.5rem)] pb-[clamp(2.5rem,5vw,4rem)]">
        <div className="fluid-container">
          <FadeIn className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#57952D] sm:text-sm">
              Careers at Kadamba
            </p>
            <h1 className="fluid-h1 mt-3 font-display font-extrabold tracking-tight text-[#263238]">
              Why Work With <span className="text-[#57952D]">Kadamba?</span>
            </h1>
            <p className="fluid-lead mt-4 text-[#64748B]">
              Build meaningful software in a calm, high-ownership engineering culture focused on
              craft, clarity, and continuous growth.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Company Culture (Clean editorial layout without background cards) */}
      <section className="fluid-section border-b border-[#E5E7EB] bg-[#F8FAFC]">
        <div className="fluid-container">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#57952D]">
              Company Culture
            </p>
            <h2 className="fluid-h2 mt-2 font-display font-bold text-[#263238]">
              Designed for Deep Work & Long-Term Growth
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CULTURE_PILLARS.map((pillar, i) => (
              <div key={pillar.title} className="border-t-2 border-[#57952D] pt-5">
                <span className="font-mono text-xs font-semibold text-[#57952D]">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#263238]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles (Clean list without background cards) */}
      <section className="fluid-section bg-white">
        <div className="fluid-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#57952D]">
                Career Opportunities
              </p>
              <h2 className="fluid-h2 mt-2 font-display font-bold text-[#263238]">
                Open Positions
              </h2>
              <p className="mt-2 text-sm text-[#64748B] sm:text-base">
                Filter by category, review full role details, and submit your application with a
                PDF resume.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {JOB_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    categoryFilter === cat
                      ? 'bg-[#57952D] text-white shadow-greenGlow'
                      : 'border border-[#E5E7EB] bg-white text-[#64748B] hover:border-[#57952D]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {filteredRoles.map((role) => (
              <div
                key={role.id}
                className="flex flex-col justify-between gap-6 py-7 transition-colors sm:flex-row sm:items-center sm:py-8"
              >
                <div className="max-w-2xl">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#57952D]">
                    {role.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#263238] sm:text-2xl">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{role.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-5 text-xs font-medium text-[#64748B]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#57952D]" /> {role.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#57952D]" /> {role.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#57952D]" /> {role.experience}
                    </span>
                  </div>
                </div>

                <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:flex-row">
                  <SecondaryButton onClick={() => setDetailRole(role)} className="w-full sm:w-auto">
                    View Details
                  </SecondaryButton>
                  <PrimaryButton onClick={() => handleOpenApply(role)} className="w-full sm:w-auto">
                    Apply Now
                  </PrimaryButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Details Modal */}
      <Dialog
        open={!!detailRole}
        onClose={() => setDetailRole(null)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { m: { xs: 1.5, sm: 3 }, width: '100%', maxHeight: '90svh', borderRadius: 3 },
        }}
      >
        {detailRole && (
          <DialogContent className="p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#57952D]">
                  {detailRole.category} · {detailRole.location}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#263238]">
                  {detailRole.title}
                </h3>
              </div>
              <IconButton
                onClick={() => setDetailRole(null)}
                size="small"
                aria-label="Close modal"
                sx={{ minWidth: 40, minHeight: 40 }}
              >
                <X className="h-5 w-5" />
              </IconButton>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B]">{detailRole.summary}</p>

            <div className="mt-6 space-y-5 text-sm">
              <div>
                <p className="font-bold text-[#263238]">Responsibilities</p>
                <ul className="mt-2 space-y-2 text-[#64748B]">
                  {detailRole.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#57952D]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-bold text-[#263238]">Requirements</p>
                <ul className="mt-2 space-y-2 text-[#64748B]">
                  {detailRole.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#57952D]" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7">
              <PrimaryButton onClick={() => handleOpenApply(detailRole)} className="w-full">
                Apply for This Role
              </PrimaryButton>
            </div>
          </DialogContent>
        )}
      </Dialog>

      {/* Application Modal */}
      <Dialog
        open={!!applyingRole}
        onClose={() => setApplyingRole(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: { m: { xs: 1.5, sm: 3 }, width: '100%', maxHeight: '92svh', borderRadius: 3 },
        }}
      >
        {applyingRole && (
          <DialogContent className="p-5 sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#57952D]">
                  Career Application
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#263238] sm:text-xl">
                  {applyingRole.title}
                </h3>
              </div>
              <IconButton
                onClick={() => setApplyingRole(null)}
                size="small"
                aria-label="Close modal"
                sx={{ minWidth: 40, minHeight: 40 }}
              >
                <X className="h-5 w-5" />
              </IconButton>
            </div>

            <CareerApplicationForm defaultPosition={applyingRole.title} />
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
