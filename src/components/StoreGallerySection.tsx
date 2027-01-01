import { Camera, ExternalLink, MapPin, Play } from 'lucide-react';
import { BUSINESS, assetUrl } from '../utils/enquiry';
import { MediaFrame } from './MediaFrame';

interface ShopPhoto {
  src: string;
  alt: string;
  caption: string;
  meta: string;
  frameClass: string;
  imgClass?: string;
}

const STOREFRONT_VIDEO = {
  watchUrl: 'https://youtu.be/Ng6Z_ko5Ia0?si=F-59LXy1h4SN9Lpj',
  thumbSrc: assetUrl('assets/real-shop/video_thumb.jpg'),
  thumbAlt: 'OM SAIRAM TELECOM store video preview thumbnail on YouTube',
  caption: 'Store Video · OM SAIRAM TELECOM',
  meta: 'Watch on YouTube',
} as const;

const STOREFRONT_PHOTO: ShopPhoto = {
  src: assetUrl('assets/real-shop/shop_front_2.jpg'),
  alt: 'Daylight storefront of OM SAIRAM TELECOM at BD 34/A, Debarati Apartment, Rabindrapally, Kestopur showing Samsung, Apple, Vivo, Oppo, OnePlus, Xiaomi, Realme, Motorola, and Google Pixel signage',
  caption: 'Daylight Storefront & Brand Displays',
  meta: 'Google Maps Photo',
  frameClass: 'aspect-[3/4] sm:aspect-[4/5] lg:h-[360px] lg:aspect-auto',
  imgClass: 'object-cover object-[center_38%]',
};

const SHOWCASE_DEVICE_PHOTOS = [
  {
    src: assetUrl('assets/real-products/galaxy_s24_ultra.jpg'),
    alt: 'Samsung Galaxy S24 Ultra flagship smartphone',
    caption: 'Samsung Galaxy Flagships',
  },
  {
    src: assetUrl('assets/real-products/pixel_9.jpg'),
    alt: 'Google Pixel 9 series smartphone',
    caption: 'Google Pixel Series',
  },
  {
    src: assetUrl('assets/real-products/nothing_phone.jpg'),
    alt: 'Nothing Phone (2a) transparent design smartphone',
    caption: 'Nothing Phone (2a) & 5G',
  },
  {
    src: assetUrl('assets/real-products/apple_watch.jpg'),
    alt: 'Apple Watch Series smartwatch',
    caption: 'Smartwatches & Wearables',
  },
  {
    src: assetUrl('assets/real-products/airpods_pro.jpg'),
    alt: 'Apple AirPods Pro wireless earbuds',
    caption: 'Apple AirPods & Audio',
  },
  {
    src: assetUrl('assets/real-products/sony_earbuds.jpg'),
    alt: 'Sony WF-1000XM noise-cancelling earbuds',
    caption: 'Sony & ANC Earbuds',
  },
] as const;

export function StoreGallerySection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-b border-slate-400/12 bg-[#080D19] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-400/12 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-cyan-300">
              Showroom &amp; Google Maps photos
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em] text-white"
            >
              Inside &amp; Outside Our Kestopur Store
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
              Authentic storefront photographs from Google Maps plus real product highlights
              available to explore in person at Debarati Apartment.
            </p>
          </div>

          <a
            href={BUSINESS.googlePhotosUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-400/25 px-4 py-2 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-cyan-400/50 hover:text-white"
          >
            <Camera className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span>See All Google Photos</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          </a>
        </div>

        {/* Featured real Google Maps storefront photo + embedded YouTube store video */}
        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-12">
          <figure className="showroom-card group flex flex-col overflow-hidden rounded-2xl border border-slate-400/14 bg-[#0B1120] lg:col-span-5">
            <MediaFrame
              src={STOREFRONT_PHOTO.src}
              alt={STOREFRONT_PHOTO.alt}
              className={`w-full bg-[#0B1120] ${STOREFRONT_PHOTO.frameClass}`}
              imgClassName={STOREFRONT_PHOTO.imgClass}
            />
            <figcaption className="flex items-center justify-between gap-3 border-t border-slate-400/10 px-4 py-3 text-xs font-medium text-slate-200">
              <span>{STOREFRONT_PHOTO.caption}</span>
              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-cyan-300">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {STOREFRONT_PHOTO.meta}
              </span>
            </figcaption>
          </figure>

          <figure className="showroom-card group flex flex-col overflow-hidden rounded-2xl border border-slate-400/14 bg-[#0B1120] lg:col-span-7">
            <a
              href={STOREFRONT_VIDEO.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch OM SAIRAM TELECOM store video on YouTube"
              className="relative block aspect-video w-full overflow-hidden bg-[#060A13] lg:h-[360px] lg:aspect-auto"
            >
              <img
                src={STOREFRONT_VIDEO.thumbSrc}
                alt={STOREFRONT_VIDEO.thumbAlt}
                loading="lazy"
                decoding="async"
                className="card-media h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A13]/80 via-[#060A13]/15 to-transparent transition-opacity duration-200 group-hover:opacity-90"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-[#060A13]/75 text-white shadow-2xl shadow-black/60 backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#FF0000] sm:h-[72px] sm:w-[72px]">
                  <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                </span>
              </span>
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-[#060A13]/80 px-3 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-sm sm:bottom-4 sm:left-4">
                <span>Tap to watch on YouTube</span>
                <ExternalLink className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              </span>
            </a>
            <figcaption className="flex items-center justify-between gap-3 border-t border-slate-400/10 px-4 py-3 text-xs font-medium text-slate-200">
              <span>{STOREFRONT_VIDEO.caption}</span>
              <a
                href={STOREFRONT_VIDEO.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-[11px] text-cyan-300 transition-colors hover:text-cyan-200"
              >
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>{STOREFRONT_VIDEO.meta}</span>
              </a>
            </figcaption>
          </figure>
        </div>

        {/* Real device highlights: horizontal snap rail on mobile, balanced 3-col grid on desktop */}
        <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 no-scrollbar touch-pan-x sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3 lg:gap-5">
          {SHOWCASE_DEVICE_PHOTOS.map((item) => (
            <figure
              key={item.caption}
              className="showroom-card group w-[80vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-400/14 bg-[#0B1120] sm:w-auto sm:max-w-none"
            >
              <MediaFrame
                src={item.src}
                alt={item.alt}
                className="aspect-[4/3] w-full bg-[#111827]"
              />
              <figcaption className="flex items-center justify-between gap-3 px-4 py-3 text-xs font-medium text-slate-300">
                <span>{item.caption}</span>
                <span className="text-slate-500">Real Photo</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Brand emblem + live Google Maps photo stream note */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-amber-400/20 bg-[#0B1120] p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-center gap-4">
            <img
              src={BUSINESS.logoPath}
              alt={`${BUSINESS.name} emblem`}
              className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-amber-400/45"
            />
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                More Customer &amp; Interior Photos on Google Maps
              </h3>
              <p className="mt-0.5 max-w-xl text-sm leading-relaxed text-slate-400">
                Google Maps restricts automatic embedding of additional customer-uploaded albums.
                Tap here to browse the full live gallery, or visit us near Ashirbad Kali Temple.
              </p>
            </div>
          </div>

          <a
            href={BUSINESS.googlePhotosUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] sm:w-auto"
          >
            <span>Open Google Photos</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
