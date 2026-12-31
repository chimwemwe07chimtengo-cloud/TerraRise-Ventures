import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { TerraRiseLogo } from './TerraRiseLogo';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';

export type PageRoute = 'home' | 'about' | 'products' | 'applications' | 'contact';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'applications', label: 'Applications' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelect = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const inquireUrl = buildWhatsAppUrl(SITE_CONFIG.generalInquiryMessage);

  return (
    <header className="sticky top-0 z-50 h-16 w-full bg-[#FFFFFF]/98 text-[#17324D] shadow-[0_1px_0_rgba(23,50,77,0.08)] backdrop-blur-sm md:h-[72px]">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Original TerraRise logo emblem + serif brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 text-left whitespace-nowrap rounded-[4px]"
          aria-label="TerraRise Ventures Home"
        >
          <TerraRiseLogo variant="mark" className="h-9 w-auto shrink-0" />
          <span className="font-logo text-[20px] leading-none font-normal tracking-[-0.01em] text-[#17324D] whitespace-nowrap">
            TerraRise Ventures
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden items-center gap-5 md:flex lg:gap-7"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative shrink-0 cursor-pointer py-2 font-sans text-[15px] leading-none font-medium whitespace-nowrap transition-colors ${
                  isActive ? 'text-[#17324D]' : 'text-[#303B45] hover:text-[#17324D]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    aria-hidden="true"
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 -bottom-[2px] left-0 h-[2px] bg-[#E77B32]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single clean primary action on desktop + mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={inquireUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[40px] shrink-0 items-center justify-center rounded-[100px] bg-[#E77B32] px-5 py-2 font-sans text-[14px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#CF6823] lg:inline-flex"
          >
            Inquire on WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[100px] text-[#17324D] transition-colors hover:bg-[#F1F4F6] md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Accessible mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 z-40 bg-[#17324D]/30 md:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 top-16 z-50 bg-[#FFFFFF] shadow-[0_14px_32px_rgba(23,50,77,0.14)] md:hidden"
              role="dialog"
              aria-label="Mobile navigation menu"
            >
              <nav className="mx-auto flex max-w-6xl flex-col px-5 pt-2 pb-5" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item) => {
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`flex min-h-[48px] w-full items-center justify-between border-b border-[#17324D]/8 text-left font-sans text-[16px] font-medium transition-colors last:border-b-0 ${
                        isActive ? 'text-[#B85314]' : 'text-[#17324D] hover:text-[#B85314]'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <span>{item.label}</span>
                    </button>
                  );
                })}
                <a
                  href={inquireUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-[100px] bg-[#E77B32] px-5 py-3 font-sans text-[15px] font-semibold text-white transition-colors hover:bg-[#CF6823]"
                >
                  Inquire on WhatsApp
                </a>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
