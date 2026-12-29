import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const MotionLink = motion.create(Link);

export function PrimaryButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  icon = true,
}) {
  const baseClasses =
    'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#57952D] px-6 py-2.5 text-sm font-semibold text-white shadow-greenGlow transition-colors duration-200 hover:bg-[#79B83B] disabled:opacity-60 disabled:pointer-events-none sm:px-7 sm:py-3';

  const content = (
    <>
      <span>{children}</span>
      {icon && <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />}
    </>
  );

  if (to) {
    return (
      <MotionLink
        to={to}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={`group ${baseClasses} ${className}`}
      >
        {content}
      </MotionLink>
    );
  }
  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={`group ${baseClasses} ${className}`}
      >
        {content}
      </motion.a>
    );
  }
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`group ${baseClasses} ${className}`}
    >
      {content}
    </motion.button>
  );
}

export function SecondaryButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  className = '',
}) {
  const baseClasses =
    'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-6 py-2.5 text-sm font-semibold text-[#263238] transition-colors duration-200 hover:border-[#57952D] hover:text-[#57952D] hover:bg-[#F4F8F1] sm:px-7 sm:py-3';

  if (to) {
    return (
      <MotionLink
        to={to}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={`${baseClasses} ${className}`}
      >
        {children}
      </MotionLink>
    );
  }
  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={`${baseClasses} ${className}`}
      >
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function LimeAccentButton({ children, to, onClick, className = '' }) {
  const baseClasses =
    'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#A6D957] px-6 py-2.5 text-sm font-semibold text-[#263238] transition-colors duration-200 hover:bg-[#79B83B] hover:text-white sm:px-7 sm:py-3';

  if (to) {
    return (
      <MotionLink to={to} whileTap={{ scale: 0.98 }} className={`${baseClasses} ${className}`}>
        {children}
      </MotionLink>
    );
  }
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function GhostLinkButton({ children, to, className = '' }) {
  return (
    <Link
      to={to}
      className={`inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#57952D] transition-colors hover:text-[#79B83B] group ${className}`}
    >
      <span>{children}</span>
      <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
