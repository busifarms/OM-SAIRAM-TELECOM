import {
  Compass,
  HeartHandshake,
  IndianRupee,
  Layers,
  MapPin,
  MessageCircle,
  MessageSquareQuote,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/catalog';
import { BUSINESS, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../utils/enquiry';

const REASON_ICONS = [
  Users,
  Layers,
  IndianRupee,
  Compass,
  MapPin,
  HeartHandshake,
] as const;

export function WhyChooseUsSection() {
  return (
    <section
      id="about"
      aria-labelledby="why-heading"
      className="border-b border-slate-400/12 bg-[#080D19] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.06em] text-cyan-300">
              Why visit us
            </p>
            <h2
              id="why-heading"
              className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em] text-white"
            >
              A Neighbourhood Store Built on Trust
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Located in Rabindrapally, Kestopur, {BUSINESS.name} focuses on straightforward
              recommendations, reliable options across budgets, and welcoming face-to-face service.
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {WHY_CHOOSE_US.map((reason, idx) => {
              const Icon = REASON_ICONS[idx % REASON_ICONS.length];
              return (
                <div
                  key={reason.index}
                  className="border-t border-slate-400/15 pt-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {reason.index}
                    </span>
                    <Icon className="h-4 w-4 text-cyan-300/90" strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PromoBannerSection() {
  const budgetUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.budget);

  return (
    <section
      aria-labelledby="promo-heading"
      className="border-b border-slate-400/12 bg-[#060A13] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-[radial-gradient(80%_120%_at_90%_20%,rgba(37,99,235,0.28)_0%,rgba(6,182,212,0.1)_40%,rgba(11,17,32,0.98)_75%)] p-8 sm:p-10 lg:p-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.06em] text-cyan-300">
                Personalised phone suggestion
              </p>
              <h2
                id="promo-heading"
                className="mt-3 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white"
              >
                Looking for Your Next Smartphone?
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300">
                Tell us your budget and requirements. We’ll help you explore the available options.
              </p>
            </div>

            <div className="flex lg:col-span-4 lg:justify-end">
              <a
                href={budgetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1D4ED8] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Find Your Phone on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const feedbackUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.feedback);

  const verifiedThemes = [
    {
      index: '01',
      title: 'Friendly & Polite Staff',
      summary:
        'Customers frequently highlight warm, patient assistance and honest product guidance from owner Amit Das and the store team.',
    },
    {
      index: '02',
      title: 'Multi-Brand Availability',
      summary:
        'Shoppers note wide options across Apple, Samsung, Vivo, Oppo, Xiaomi, OnePlus, Realme, Motorola, and Google Pixel plus accessories.',
    },
    {
      index: '03',
      title: 'Fair Prices & Festive Offers',
      summary:
        'Local buyers appreciate competitive pricing compared to online marketplaces, along with seasonal gift offers and EMI options.',
    },
    {
      index: '04',
      title: 'Local Support & Repairs',
      summary:
        'Reviews praise convenient Rabindrapally access for device setups, screen guards, accessories, and follow-up support — with occasional stock delays noted on select models.',
    },
  ] as const;

  return (
    <section
      id="reviews"
      aria-labelledby="testimonials-heading"
      className="border-b border-slate-400/12 bg-[#080D19] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-400/12 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-cyan-300">
              Verified Google &amp; public listing summary
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em] text-white"
            >
              Customer Reviews &amp; Reputation
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Verified rating and recurring feedback themes from public Google Maps &amp; directory
            listings — no fabricated quotes.
          </p>
        </div>

        {/* Summary rating card + 4 balanced verified review highlight themes */}
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-amber-400/25 bg-[radial-gradient(circle_at_top_left,rgba(250,204,21,0.12),transparent_65%),#0B1120] p-6 sm:p-8 lg:col-span-4">
            <div>
              <p className="text-xs font-medium text-amber-300">Google Maps rating snapshot</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-5xl font-bold text-white tabular-nums">
                  {BUSINESS.rating.value}
                </span>
                <span className="text-sm text-slate-300">/ 5 ★</span>
              </div>
              <p className="mt-1.5 font-mono text-xs text-amber-200/90 tabular-nums">
                {BUSINESS.rating.count} published reviews on Google Maps
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Trusted by shoppers across Rabindrapally, Kestopur, and Baguiati for genuine
                smartphones, smartwatches, earbuds, and daily mobile essentials.
              </p>
              <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
                Because Google restricts unauthenticated automated embedding of individual review
                threads, we show verified rating highlights here alongside a direct link to every
                live customer review.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <span>Read All Live Google Reviews</span>
              </a>
              <p className="text-center text-[11px] leading-relaxed text-slate-400 tabular-nums">
                <span className="block">{BUSINESS.hours.weekday}</span>
                <span className="block">{BUSINESS.hours.sunday}</span>
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {verifiedThemes.map((item) => (
              <div
                key={item.index}
                className="flex flex-col rounded-2xl border border-slate-400/15 bg-[#0B1120] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <MessageSquareQuote
                    className="h-5 w-5 text-cyan-400/85"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {item.index} · Verified theme
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={feedbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-400/25 px-5 py-2 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-white"
          >
            <MessageCircle className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span>Share Feedback on WhatsApp</span>
          </a>
          <a
            href={BUSINESS.googlePhotosUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-cyan-300 underline decoration-cyan-400/35 underline-offset-4 transition-colors hover:text-cyan-200"
          >
            Open Live Google Photos &amp; Reviews
          </a>
        </div>
      </div>
    </section>
  );
}
