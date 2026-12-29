import { FadeIn } from '../animations/MotionPrimitives';
import { OrganicDivider } from '../brand/BotanicalMotifs';

export function EyebrowBadge({ children, number, align = 'left', className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 ${
        align === 'center' ? 'justify-center' : ''
      } ${className}`}
    >
      {align === 'center' && (
        <span className="hidden h-px w-6 bg-[#A6D957] sm:inline-block" aria-hidden="true" />
      )}
      <span className="inline-flex items-center gap-2 rounded-md border border-[#A6D957]/60 bg-[#F4F8F1] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#57952D] sm:text-xs">
        {number ? (
          <span className="font-mono text-[11px] font-bold text-[#57952D]">{number}</span>
        ) : (
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#57952D]" />
        )}
        <span>{children}</span>
      </span>
      <span className="hidden h-px w-6 bg-[#A6D957] sm:inline-block" aria-hidden="true" />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  number,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  if (align === 'center') {
    return (
      <FadeIn className={`mx-auto max-w-3xl text-center ${className}`}>
        {eyebrow && (
          <EyebrowBadge number={number} align="center" className="mb-4">
            {eyebrow}
          </EyebrowBadge>
        )}
        <h2 className="fluid-h2 font-display font-extrabold tracking-tight text-[#263238]">
          {title}
        </h2>
        <div
          className="mx-auto mt-4 flex items-center justify-center gap-1.5"
          aria-hidden="true"
        >
          <span className="h-1 w-10 rounded-full bg-[#57952D]" />
          <span className="h-1 w-3 rounded-full bg-[#A6D957]" />
        </div>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg">
            {subtitle}
          </p>
        )}
      </FadeIn>
    );
  }

  return (
    <FadeIn className={`max-w-2xl ${className}`}>
      {eyebrow && (
        <EyebrowBadge number={number} align="left" className="mb-4">
          {eyebrow}
        </EyebrowBadge>
      )}
      <div className="border-l-[3px] border-[#57952D] pl-4 sm:pl-5">
        <h2 className="fluid-h2 font-display font-extrabold tracking-tight text-[#263238]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base leading-relaxed text-[#64748B] sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </FadeIn>
  );
}

export function PageHero({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-white pt-[clamp(6.5rem,12vw,9.5rem)]">
      <div className="fluid-container relative pb-[clamp(2.5rem,5vw,4rem)]">
        <FadeIn className="max-w-3xl">
          {eyebrow && (
            <EyebrowBadge align="left" className="mb-5">
              {eyebrow}
            </EyebrowBadge>
          )}
          <div className="border-l-[3px] border-[#57952D] pl-4 sm:pl-6">
            <h1 className="fluid-h1 font-display font-extrabold tracking-tight text-[#263238]">
              {title}
            </h1>
            {subtitle && (
              <p className="fluid-lead mt-4 text-[#64748B] sm:mt-5">
                {subtitle}
              </p>
            )}
          </div>
          {children && <div className="mt-7 pl-4 sm:mt-8 sm:pl-6">{children}</div>}
        </FadeIn>
      </div>
      <OrganicDivider fill="#F8FAFC" />
    </section>
  );
}
