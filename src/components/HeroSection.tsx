import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { HERO_MEDIA } from '../data/catalog';
import { BUSINESS, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../utils/enquiry';
import { MediaFrame } from './MediaFrame';

const HERO_HIGHLIGHTS = [
  { label: 'Wide Product Selection', detail: 'Smartphones, audio, wearables & daily essentials' },
  { label: 'Competitive Prices', detail: 'Transparent store quotes on WhatsApp' },
  { label: 'Friendly Customer Support', detail: 'Straightforward guidance in Kestopur' },
] as const;

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="hero-ambient relative overflow-hidden border-b border-slate-400/12"
    >
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 md:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial narrative */}
          <div className="reveal-up lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.06em] text-cyan-300 sm:text-[13px]">
              Rabindrapally, Kestopur · Kolkata
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-[clamp(2.15rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white"
            >
              Everything Mobile. Everything You Need.
            </h1>

            <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.68] text-slate-300 sm:text-base">
              Discover smartphones, accessories and the latest gadgets at competitive prices. Visit{' '}
              <span className="font-semibold text-slate-100 whitespace-nowrap">{BUSINESS.name}</span>{' '}
              in Kestopur for great products and friendly service.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <a
                href="#products"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1D4ED8] sm:px-5"
              >
                <span>Explore Products</span>
                <ArrowRight className="hidden h-4 w-4 sm:inline" aria-hidden="true" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-100 whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-cyan-500/20 sm:px-5"
              >
                <MessageCircle className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={BUSINESS.phoneHref}
                className="col-span-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-400/25 bg-slate-900/40 px-4 py-2.5 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-amber-400/50 hover:text-white sm:col-span-1 sm:px-5"
              >
                <Phone className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right studio hardware showcase */}
          <div className="reveal-up reveal-delay-1 relative lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-slate-300/12 bg-[#0B1120]">
              <MediaFrame
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                priority
                className="aspect-[4/3] w-full"
                imgClassName="object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A13]/85 via-[#060A13]/10 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 sm:py-4">
                <p className="text-xs font-medium text-slate-100 sm:text-[13px]">
                  OM SAIRAM TELECOM · Rabindrapally, Kestopur
                </p>
                <p className="hidden font-mono text-xs text-cyan-300 tabular-nums sm:block">
                  {BUSINESS.phoneDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width hairline trust highlights strip below the hero split */}
        <div className="reveal-up reveal-delay-2 mt-12 grid gap-6 border-t border-slate-400/14 pt-8 sm:grid-cols-3 lg:mt-14 lg:gap-8">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <h2 className="font-sans text-sm font-semibold tracking-normal text-slate-100">
                {item.label}
              </h2>
              <p className="text-[13px] leading-relaxed text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
