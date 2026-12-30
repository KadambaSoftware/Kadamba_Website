import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ChevronsUp } from 'lucide-react';
import Logo from '../common/Logo';
import { COMPANY } from '../../data/company';
import { FOOTER_COLUMNS } from '../../data/navigation';

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function NaukriIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="currentColor" />
      <circle cx="10.3" cy="6.4" r="1.9" fill="#263238" />
      <path
        d="M8.6 11.1c0-.9.5-1.6 1.5-2.1l5.1-2.5v3.4l-4.9 2.4c-1 .5-1.7.1-1.7-1.2z"
        fill="#263238"
      />
      <path
        d="M8.6 11.2c0 .9.5 1.6 1.3 2.3l5.3 4.1v3.5l-5.5-4.3c-.8-.7-1.1-1.5-1.1-2.6v-3z"
        fill="#263238"
        fillOpacity="0.8"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.08c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.14.11-1.84-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.31 1.7 2.12 1.17 1.04 2.16 1.37 2.46 1.52.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.74-.16 1.42z" />
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialIcons = [
    {
      label: 'LinkedIn',
      href: '#linkedin-placeholder',
      icon: LinkedInIcon,
      external: false,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/KadambaSoftware',
      icon: GitHubIcon,
      external: true,
    },
    {
      label: 'Naukri',
      href: '#naukri-placeholder',
      icon: NaukriIcon,
      external: false,
    },
    {
      label: 'WhatsApp',
      href: `https://wa.me/${COMPANY.rawPhone}`,
      icon: WhatsAppIcon,
      external: true,
    },
  ];

  return (
    <footer className="relative bg-[#263238] text-white">
      {/* Curved Top-Border Scroll-to-Top Dome (flush with footer top edge) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="group absolute -top-[45px] left-1/2 flex h-[46px] w-[144px] -translate-x-1/2 cursor-pointer items-center justify-center focus:outline-none"
      >
        <svg
          viewBox="0 0 160.7 61.5"
          className="h-full w-full text-[#263238]"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M80.3,0C54.6,0,46.2,61.5,0,61.5h160.7C114.5,61.5,106.1,0,80.3,0z"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center pt-3 text-white transition-colors group-hover:text-[#A6D957]">
          <ChevronsUp className="h-4 w-4 animate-bounce" />
        </span>
      </button>

      <div className="fluid-container py-8 sm:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Brand, Intro, Contact & Icon-Only Socials */}
          <div className="lg:col-span-4">
            <Logo showSubtitle light />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Kadamba Software Private Limited is a software development, IT consulting, and
              technology services company in Hyderabad.
            </p>

            <div className="mt-4 space-y-2 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A6D957]" />
                <span>{COMPANY.headquarters}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#A6D957]" />
                <a href={`mailto:${COMPANY.email}`} className="break-all hover:text-white">
                  {COMPANY.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#A6D957]" />
                <span>{COMPANY.phone}</span>
              </div>
            </div>

            {/* Icon-Only Social Links (No background cards, Kadamba green) */}
            <div className="mt-5 flex items-center gap-4">
              {socialIcons.map((soc) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target={soc.external ? '_blank' : undefined}
                    rel={soc.external ? 'noopener noreferrer' : undefined}
                    aria-label={soc.label}
                    title={soc.label}
                    className="inline-flex h-9 w-9 items-center justify-center text-[#79B83B] transition-transform duration-200 hover:-translate-y-0.5 hover:text-[#A6D957]"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-1 gap-6 xs:grid-cols-2 sm:grid-cols-3 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                  {col.title}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {col.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="inline-flex min-h-[32px] items-center text-sm text-slate-300 transition-colors hover:text-[#A6D957]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>© 2027 {COMPANY.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
