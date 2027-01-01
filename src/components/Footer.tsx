import { ExternalLink, Facebook, Instagram, MessageCircle, Phone } from 'lucide-react';
import { CATEGORIES, NAV_LINKS } from '../data/catalog';
import { BUSINESS, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../utils/enquiry';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#05080F] pb-24 pt-14 md:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-slate-400/12 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 text-white transition-colors hover:text-cyan-300"
            >
              <img
                src={BUSINESS.logoPath}
                alt="OM SAIRAM TELECOM logo"
                className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-amber-400/50"
              />
              <span className="font-display text-lg font-bold tracking-[0.06em]">
                {BUSINESS.name}
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              {BUSINESS.tagline} Explore smartphones, smartwatches, earbuds, chargers, and everyday
              mobile accessories in Rabindrapally.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find OM SAIRAM TELECOM on Facebook"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-400/20 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/60 hover:text-white"
              >
                <Facebook className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                <span>Facebook</span>
              </a>
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find OM SAIRAM TELECOM on Instagram"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-400/20 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-pink-400/60 hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-cyan-400/25 px-3 py-1.5 text-xs font-medium text-cyan-300 transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-400/20 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-300/40 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.06em] text-slate-300">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.06em] text-slate-300">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href={buildWhatsAppUrl(category.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-cyan-300"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.06em] text-slate-300">
              Store Contact
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {BUSINESS.addressLine1},{' '}
              {BUSINESS.addressLine2}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 tabular-nums">
              <span className="block">{BUSINESS.hours.weekday}</span>
              <span className="block">{BUSINESS.hours.sunday}</span>
            </p>
            <a
              href={BUSINESS.phoneHref}
              className="mt-4 inline-flex min-h-[40px] items-center gap-2 font-mono text-sm font-medium text-slate-100 tabular-nums transition-colors hover:text-cyan-300"
            >
              <Phone className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {year} {BUSINESS.name}. All rights reserved.</p>
          <p>Product availability &amp; pricing confirmed in-store or via WhatsApp.</p>
        </div>

        <div className="mt-5 border-t border-slate-400/10 pt-5 text-center">
          <p className="text-xs tracking-wide text-slate-400">
            made by{' '}
            <a
              href="https://busifarms.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 transition-colors hover:text-cyan-200"
            >
              busifarms.netlify.app
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
