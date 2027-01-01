import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/enquiry';
import { MediaFrame } from './MediaFrame';

export function CategoriesSection() {
  const [heroCategory, ...restCategories] = CATEGORIES;
  const topRowSide = restCategories.slice(0, 2);
  const bottomRow = restCategories.slice(2);

  return (
    <section
      id="accessories"
      aria-labelledby="categories-heading"
      className="border-b border-slate-400/12 bg-[#080D19] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-400/12 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-cyan-300">
              Browse by department
            </p>
            <h2
              id="categories-heading"
              className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em] text-white"
            >
              Product Categories
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Tap any category below to ask about available models, compatible options, and current
            in-store pricing directly on WhatsApp.
          </p>
        </div>

        {/* Asymmetric editorial spread: 1 commanding anchor + 2 stacked right */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <a
            href={buildWhatsAppUrl(heroCategory.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="showroom-card group relative flex flex-col overflow-hidden rounded-2xl border border-slate-400/14 bg-[#0B1120] lg:col-span-7"
          >
            <MediaFrame
              src={heroCategory.image}
              alt={heroCategory.alt}
              className="aspect-[4/3] w-full flex-1 lg:aspect-auto lg:min-h-[390px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A13]/92 via-[#060A13]/35 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs text-cyan-300 tabular-nums">
                  {heroCategory.index}. Category
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-white sm:text-3xl">
                  {heroCategory.name}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                  {heroCategory.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors group-hover:text-cyan-200">
                  <span>Inquire on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </a>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {topRowSide.map((category) => (
              <a
                key={category.id}
                href={buildWhatsAppUrl(category.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="showroom-card group relative flex flex-col overflow-hidden rounded-2xl border border-slate-400/14 bg-[#0B1120]"
              >
                <MediaFrame
                  src={category.image}
                  alt={category.alt}
                  imgClassName="object-top"
                  className="aspect-[16/9] w-full flex-1"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A13]/96 via-[#060A13]/58 to-transparent"
                />
                <div className="relative z-10 mt-auto p-5 pt-0 -mt-12 sm:p-6 sm:pt-0 sm:-mt-14">
                  <p className="font-mono text-xs text-cyan-300 tabular-nums">
                    {category.index}. Category
                  </p>
                  <div className="mt-1 flex items-end justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {category.name}
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-cyan-300 transition-colors group-hover:text-cyan-200">
                      <span>Inquire</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">
                    {category.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Clean 4-column accessories & gadgets row */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bottomRow.map((category) => (
            <a
              key={category.id}
              href={buildWhatsAppUrl(category.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="showroom-card group flex flex-col overflow-hidden rounded-2xl border border-slate-400/14 bg-[#0B1120]"
            >
              <MediaFrame
                src={category.image}
                alt={category.alt}
                artworkVariant={category.artworkVariant}
                className="aspect-[4/3] w-full"
              />
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-xs text-slate-400 tabular-nums">
                  {category.index}. Department
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {category.name}
                </h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate-400">
                  {category.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-cyan-300 transition-colors group-hover:text-cyan-200">
                  <span>Inquire on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
