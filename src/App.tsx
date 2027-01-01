/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { CategoriesSection } from './components/CategoriesSection';
import { FeaturedSection } from './components/FeaturedSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationAndContactSection } from './components/LocationAndContact';
import { Navbar } from './components/Navbar';
import { StoreGallerySection } from './components/StoreGallerySection';
import {
  PromoBannerSection,
  TestimonialsSection,
  WhyChooseUsSection,
} from './components/StorySections';

export default function App() {
  useEffect(() => {
    // Keep canonical and Open Graph URLs accurate on GitHub Pages subpaths or custom domains
    const currentUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;
  }, []);

  return (
    <div className="min-h-screen bg-[#060A13] text-[#F1F5F9]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <CategoriesSection />
        <FeaturedSection />
        <StoreGallerySection />
        <WhyChooseUsSection />
        <PromoBannerSection />
        <TestimonialsSection />
        <LocationAndContactSection />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
