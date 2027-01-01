import { useMemo, useState } from 'react';
import { MessageCircle, Search, X } from 'lucide-react';
import {
  CATALOGUE_BRANDS,
  CATALOGUE_CATEGORIES,
  INDIA_CATALOGUE,
  filterIndiaCatalogue,
  type CatalogueCategory,
} from '../data/indiaCatalog';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../utils/enquiry';
import { MediaFrame } from './MediaFrame';

const INITIAL_VISIBLE = 12;

export function FeaturedSection() {
  const [activeCategory, setActiveCategory] = useState<CatalogueCategory>('all');
  const [activeBrand, setActiveBrand] = useState<string>('All Brands');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAll, setShowAll] = useState<boolean>(false);

  const filtered = useMemo(
    () => filterIndiaCatalogue(INDIA_CATALOGUE, activeCategory, activeBrand, searchQuery),
    [activeCategory, activeBrand, searchQuery]
  );

  const isFiltering =
    activeCategory !== 'all' || activeBrand !== 'All Brands' || searchQuery.trim().length > 0;
  const visibleItems =
    showAll || isFiltering ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const hasMore = !showAll && !isFiltering && filtered.length > INITIAL_VISIBLE;

  const clearFilters = () => {
    setActiveCategory('all');
    setActiveBrand('All Brands');
    setSearchQuery('');
    setShowAll(false);
  };

  return (
    <section
      id="products"
      aria-labelledby="featured-heading"
      className="border-b border-slate-400/12 bg-[#060A13] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-cyan-300">
              India product directory · {INDIA_CATALOGUE.length} models
            </p>
            <h2
              id="featured-heading"
              className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em] text-white"
            >
              Smartphones, Smartwatches &amp; Earbuds
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400">
              Popular models available across India. Tap <strong className="text-slate-200">Inquire</strong>{' '}
              on any product to check live stock, colour options, and today’s best store price on
              WhatsApp.
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search phone, watch, brand..."
              aria-label="Search phones, smartwatches, earbuds, or brands"
              className="block min-h-[44px] w-full rounded-lg border border-slate-400/20 bg-[#0B1120] pl-10 pr-9 text-base text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:outline-none sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category segmented tabs */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-slate-400/12 py-4">
          <div
            role="tablist"
            aria-label="Filter by product type"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-400/15 bg-[#0B1120] p-1"
          >
            {CATALOGUE_CATEGORIES.map((tab) => {
              const selected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 sm:text-[13px] ${
                    selected
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-400 tabular-nums">
            Showing {visibleItems.length} of {filtered.length} models
            {isFiltering && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-3 font-semibold text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
              >
                Reset filters
              </button>
            )}
          </p>
        </div>

        {/* Scrollable Brand filter bar */}
        <div
          aria-label="Filter by brand"
          className="no-scrollbar mt-4 flex snap-x snap-proximity items-center gap-2 overflow-x-auto pb-2 touch-pan-x"
        >
          {CATALOGUE_BRANDS.map((brand) => {
            const active = activeBrand === brand;
            return (
              <button
                key={brand}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveBrand(brand)}
                className={`min-h-[38px] shrink-0 snap-start rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                    : 'border-slate-400/15 bg-[#0B1120] text-slate-300 hover:border-slate-300/35 hover:text-white'
                }`}
              >
                {brand}
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        {visibleItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-400/15 bg-[#0B1120] p-10 text-center">
            <p className="font-display text-lg font-semibold text-white">No matching models found</p>
            <p className="mt-2 text-sm text-slate-400">
              Try another search term or message us directly on WhatsApp to ask about any model in
              India.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={clearFilters}
                className="min-h-[42px] rounded-lg border border-slate-400/25 px-4 py-2 text-sm font-semibold text-slate-100 hover:border-cyan-400/50"
              >
                Show All Products
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hello OM SAIRAM TELECOM! I am searching for "${searchQuery || activeBrand}". Could you check availability and pricing?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <div
            data-testid="featured-products-grid"
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {visibleItems.map((product) => {
              const message = buildProductEnquiryMessage(product.name, product.brand);
              return (
                <article
                  key={product.id}
                  className="showroom-card group flex flex-col overflow-hidden rounded-2xl border border-slate-400/14 bg-[#0B1120]"
                >
                  <MediaFrame
                    src={product.image}
                    alt={product.alt}
                    fit={product.fit ?? 'contain'}
                    stageClassName={product.surface === 'dark' ? 'bg-[#05070B]' : 'bg-white'}
                    className={`aspect-[4/3] w-full ${product.fit === 'cover' ? '' : 'p-3.5'}`}
                    imgClassName="object-center"
                  />

                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[11px] font-medium text-slate-400">
                      {product.brand}
                      <span className="mx-1.5 text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span>{product.segment}</span>
                    </p>

                    <h3 className="mt-1.5 font-display text-[17px] font-semibold leading-snug text-white">
                      {product.name}
                    </h3>

                    <p className="mt-1.5 flex-1 text-xs text-slate-400">
                      Contact store for current stock &amp; price
                    </p>

                    <a
                      href={buildWhatsAppUrl(message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-slate-400/20 bg-slate-900/75 px-4 py-2 text-sm font-semibold text-slate-100 transition-colors duration-200 hover:border-cyan-400/50 hover:bg-[#2563EB] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Inquire</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-cyan-400/35 bg-[#0B1120] px-7 py-2.5 text-sm font-semibold text-cyan-200 transition-colors hover:border-cyan-400/70 hover:bg-[#2563EB] hover:text-white"
            >
              Show All {filtered.length} Models
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
