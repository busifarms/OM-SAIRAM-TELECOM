import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { NAV_LINKS } from '../data/catalog';
import { BUSINESS, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../utils/enquiry';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'glass-surface border-slate-400/15'
          : 'border-transparent bg-[#060A13]/85 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-16 lg:gap-8 lg:px-8">
        {/* Zone 1: Uploaded logo + single-line brand wordmark */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-slate-50 transition-colors hover:text-cyan-300"
        >
          <img
            src={BUSINESS.logoPath}
            alt="OM SAIRAM TELECOM logo"
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-amber-400/50 sm:h-10 sm:w-10"
          />
          <span className="font-display text-[14px] font-bold tracking-[0.06em] sm:text-[15px]">
            {BUSINESS.name}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative whitespace-nowrap shrink-0 py-1 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-cyan-400 transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Call & WhatsApp actions (desktop) / Hamburger (mobile) */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
            className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-400/25 px-3 py-2 text-xs font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-cyan-400/50 hover:text-white lg:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[38px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1D4ED8] md:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Chat With Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-400/20 text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-slate-400/15 bg-[#090F1D] px-4 pb-5 pt-3 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-slate-400/10">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center text-[15px] font-medium text-slate-200 transition-colors hover:text-cyan-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-400/25 px-3 py-2.5 text-sm font-semibold text-slate-100"
            >
              <Phone className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
