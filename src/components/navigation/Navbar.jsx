import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { Drawer, Collapse } from '@mui/material';
import Logo from '../common/Logo';
import ScrollProgressBar from './ScrollProgressBar';
import { PRIMARY_NAV } from '../../data/navigation';
import { SERVICES } from '../../data/services';
import { COMPANY } from '../../data/company';
import { useScrolled } from '../../hooks/useScrollPosition';

export default function Navbar() {
  const isScrolled = useScrolled(24);
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  return (
    <>
      <ScrollProgressBar />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-soft'
            : 'bg-white/90 backdrop-blur-sm'
        }`}
      >
        {/* Executive Top Utility Bar (Desktop lg+, hides smoothly on scroll) */}
        <div
          className={`hidden overflow-hidden border-b border-[#E5E7EB]/70 bg-[#263238] text-[11px] text-slate-300 transition-all duration-300 lg:block ${
            isScrolled ? 'max-h-0 border-b-0 opacity-0' : 'max-h-10 opacity-100'
          }`}
        >
          <div className="fluid-container flex h-9 items-center justify-between">
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-[#A6D957]" />
                <span>{COMPANY.shortLocation}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3 w-3 text-[#A6D957]" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
                  {COMPANY.email}
                </a>
              </span>
            </div>
            <div className="flex items-center gap-5">
              <span>{COMPANY.officeHours}</span>
              <a
                href={`tel:${COMPANY.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 font-semibold text-[#A6D957] hover:text-white"
              >
                <Phone className="h-3 w-3" />
                <span>{COMPANY.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="fluid-container flex min-h-[4.25rem] items-center justify-between gap-3 py-2 sm:min-h-[4.5rem]">
          <Logo showSubtitle className="shrink-0" />

          {/* Desktop & Laptop Navigation with animated layoutId indicator */}
          <nav
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
            aria-label="Primary Navigation"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive =
                item.path === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.path);

              if (item.hasMegaMenu) {
                return (
                  <div
                    key={item.path}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <NavLink
                      to={item.path}
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                        isActive
                          ? 'font-semibold text-[#57952D]'
                          : 'text-[#263238] hover:text-[#57952D]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          megaOpen ? 'rotate-180' : ''
                        }`}
                      />
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-[#57952D]"
                        />
                      )}
                    </NavLink>

                    {/* Animated Mega Menu Dropdown */}
                    <AnimatePresence>
                      {megaOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="absolute left-1/2 top-full w-[min(90vw,34rem)] -translate-x-1/2 pt-3"
                        >
                          <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-elevated sm:p-5">
                            <div className="mb-3 flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
                              <p className="font-display text-sm font-bold text-[#263238]">
                                Our Services
                              </p>
                              <Link
                                to="/services"
                                onClick={() => setMegaOpen(false)}
                                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#57952D] hover:text-[#79B83B]"
                              >
                                View all <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5">
                              {SERVICES.map((service) => (
                                <Link
                                  key={service.id}
                                  to={`/services#${service.id}`}
                                  onClick={() => setMegaOpen(false)}
                                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#263238] transition-colors hover:bg-[#F4F8F1] hover:text-[#57952D]"
                                >
                                  {service.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={`relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                    isActive
                      ? 'font-semibold text-[#57952D]'
                      : 'text-[#263238] hover:text-[#57952D]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-[#57952D]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Let's Talk CTA + Mobile/Tablet Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/contact"
              className="hidden min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#57952D] px-5 py-2 text-xs font-semibold text-white shadow-greenGlow transition-all hover:-translate-y-0.5 hover:bg-[#79B83B] sm:inline-flex lg:px-6 lg:text-sm"
            >
              Let’s Talk
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E5E7EB] text-[#263238] transition-colors hover:bg-[#F8FAFC] lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        <Drawer
          anchor="right"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          PaperProps={{
            sx: {
              width: 'min(88vw, 22.5rem)',
              p: { xs: 2.5, sm: 3 },
              bgcolor: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
            },
          }}
        >
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
            <Logo showSubtitle />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#263238]"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            className="mt-4 flex flex-1 flex-col gap-1 overflow-y-auto pr-1"
            aria-label="Mobile Navigation"
          >
            {PRIMARY_NAV.map((item) =>
              item.hasMegaMenu ? (
                <div key={item.path} className="rounded-lg">
                  <div className="flex items-center justify-between">
                    <NavLink
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-[44px] flex-1 items-center rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#F4F8F1] font-semibold text-[#57952D]'
                            : 'text-[#263238] hover:bg-[#F8FAFC]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-label="Toggle services submenu"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F8FAFC]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                  <Collapse in={mobileServicesOpen}>
                    <div className="ml-3 mt-1 space-y-0.5 border-l-2 border-[#E5E7EB] pl-3">
                      {SERVICES.map((s) => (
                        <Link
                          key={s.id}
                          to={`/services#${s.id}`}
                          onClick={() => setMobileOpen(false)}
                          className="flex min-h-[40px] items-center rounded-lg px-2.5 py-1.5 text-sm text-[#64748B] hover:bg-[#F4F8F1] hover:text-[#57952D]"
                        >
                          {s.title}
                        </Link>
                      ))}
                    </div>
                  </Collapse>
                </div>
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F4F8F1] font-semibold text-[#57952D]'
                        : 'text-[#263238] hover:bg-[#F8FAFC]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="mt-4 border-t border-[#E5E7EB] pt-4">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#57952D] px-6 py-3 text-sm font-semibold text-white shadow-greenGlow hover:bg-[#79B83B]"
            >
              Let’s Talk <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Drawer>
      </header>
    </>
  );
}
