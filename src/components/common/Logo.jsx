import { useState } from 'react';
import { Link } from 'react-router-dom';
import kadambaTreeLogo from '../../assets/Kadamba Software Tree Logo.png';
import kadambaFooterLogo from '../../assets/KadambaLogoFooter.png';

/**
 * Official Kadamba Software Private Limited Tree Logo.
 * Used in both Navbar (light=false) and Footer (light=true).
 */
export default function Logo({
  className = '',
  showSubtitle = false,
  light = false,
  logoSrc,
}) {
  const [imgError, setImgError] = useState(false);
  const resolvedLogo = logoSrc || (light ? kadambaFooterLogo : kadambaTreeLogo);

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-3 group focus:outline-none ${className}`}
      aria-label="Kadamba Software Private Limited Home"
    >
      {!imgError ? (
        <img
          src={resolvedLogo}
          alt="Kadamba Software Private Limited"
          height={light ? 64 : 56}
          loading="eager"
          decoding="async"
          onError={() => setImgError(true)}
          className={`w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] ${light ? 'h-14 sm:h-16' : 'h-12 sm:h-14'
            }`}
        />
      ) : (
        <>
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#57952D]/20 bg-[#57952D] transition-transform duration-300 group-hover:scale-[1.03]">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <circle cx="18" cy="10.5" r="4" fill="#A6D957" />
              <circle cx="11.5" cy="15" r="3.2" fill="#FFFFFF" fillOpacity="0.92" />
              <circle cx="24.5" cy="15" r="3.2" fill="#FFFFFF" fillOpacity="0.92" />
              <path
                d="M18 14.5V27.5M18 21.5L12.5 17M18 19.5L23.5 17M14 28.5C15.5 27.5 20.5 27.5 22 28.5"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={`font-display text-lg font-bold tracking-tight ${light ? 'text-white' : 'text-[#263238]'
                }`}
            >
              Kadamba
            </span>
            {showSubtitle && (
              <span
                className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${light ? 'text-[#A6D957]' : 'text-[#57952D]'
                  }`}
              >
                Software Pvt. Ltd.
              </span>
            )}
          </div>
        </>
      )}
    </Link>
  );
}
