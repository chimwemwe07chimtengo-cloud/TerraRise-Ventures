import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone } from 'lucide-react';
import { PRODUCTS, PRODUCT_SECTIONS, type ProductCategory } from '../data/products';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { FaqAccordion } from '../components/FaqAccordion';
import { ImageLightbox, type LightboxPhoto } from '../components/ImageLightbox';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { WhatsAppIcon } from '../components/SocialIcons';
import type { PageRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onNavigateCategory: (category: ProductCategory) => void;
  onOpenProduct: (productId: string) => void;
}

const EASE_SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const HERO_INTERVAL_MS = 60_000;

const HERO_SLIDES = [
  {
    src: SITE_CONFIG.photos.heroFarmAerial,
    alt: 'Aerial view of an integrated agricultural farm landscape with fields and farm structures',
    position: 'object-center',
  },
  {
    src: SITE_CONFIG.photos.heroLocalChickens,
    alt: 'Indigenous black local chickens feeding inside a clean poultry house',
    position: 'object-center',
  },
  {
    src: SITE_CONFIG.photos.heroCropsField,
    alt: 'Crops growing in irrigated rows across an agricultural field in Salima, Malawi',
    position: 'object-center',
  },
  {
    src: SITE_CONFIG.photos.heroFarmLivestock,
    alt: 'Cattle and goats grazing on sunlit green pasture on the farm',
    position: 'object-center',
  },
  {
    src: SITE_CONFIG.photos.heroBrandedDelivery,
    alt: 'TerraRise Ventures delivery driver handing a branded farm produce box to a customer at home beside a customized delivery van',
    position: 'object-[center_35%]',
  },
] as const;

const WHY_CHOOSE = [
  {
    index: '01',
    title: 'Direct farm supply',
    description:
      'Order poultry, livestock, eggs, and seasonal produce directly from our Salima team with no unnecessary middlemen.',
  },
  {
    index: '02',
    title: 'Clear, responsive ordering',
    description:
      'Message us on WhatsApp or call directly to confirm live availability, pricing, pickup timing, and delivery options.',
  },
  {
    index: '03',
    title: 'Integrated farm variety',
    description:
      'Households, retailers, and local buyers can source poultry, livestock, and seasonal crops from a single farm in Salima.',
  },
];

const GALLERY_PHOTOS: (LightboxPhoto & { spanClass: string; aspectClass: string })[] = [
  {
    src: SITE_CONFIG.photos.broilersHouseWide,
    alt: 'Wide view inside the deep-litter broiler poultry house',
    title: 'Broiler poultry house',
    subtitle: 'Ventilated deep-litter housing in Salima',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10] sm:aspect-[16/10]',
  },
  {
    src: SITE_CONFIG.photos.broilersVertical,
    alt: 'White broilers gathered around fresh watering stations',
    title: 'Daily poultry care',
    subtitle: 'Clean feeders and watering lines',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    src: SITE_CONFIG.photos.localChickens,
    alt: 'Indigenous black local chickens feeding indoors',
    title: 'Indigenous local flock',
    subtitle: 'Hardy local chickens raised on the farm',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    src: SITE_CONFIG.photos.categoryProduce,
    alt: 'Freshly harvested tomatoes, bananas, and leafy greens in wooden farm crates',
    title: 'Seasonal farm harvest',
    subtitle: 'Illustrative preview of produce range',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
];

export function HomePage({
  onNavigate,
  onNavigateCategory,
  onOpenProduct,
}: HomePageProps) {
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);
  const [heroSlideState, setHeroSlideState] = useState<{
    activeSlide: number;
    previousSlide: number | null;
  }>({ activeSlide: 0, previousSlide: null });
  const touchStartX = useRef<number | null>(null);
  const { activeSlide, previousSlide } = heroSlideState;
  const advanceSlide = useCallback(() => {
    setHeroSlideState((current) => ({
      activeSlide: (current.activeSlide + 1) % HERO_SLIDES.length,
      previousSlide: current.activeSlide,
    }));
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      advanceSlide();
    }, HERO_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [advanceSlide]);

  const broilers = PRODUCTS.find((p) => p.id === 'broilers')!;
  const localChickens = PRODUCTS.find((p) => p.id === 'local-chickens')!;
  const eggs = PRODUCTS.find((p) => p.id === 'eggs')!;

  const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.generalInquiryMessage);

  return (
    <div className="w-full bg-[#FFFFFF] text-[#303B45]">
      {/* 1. Full-bleed crossfade hero carousel with navy overlay */}
      <section
        className="relative flex min-h-[440px] w-full items-center overflow-hidden bg-[#17324D] [touch-action:pan-y] sm:min-h-[500px] lg:min-h-[580px]"
        onTouchStart={(event) => {
          touchStartX.current = event.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          const startX = touchStartX.current;
          const endX = event.changedTouches[0]?.clientX;
          touchStartX.current = null;
          if (startX !== null && endX !== undefined && startX - endX >= 40) {
            advanceSlide();
          }
        }}
      >
        {HERO_SLIDES.map((slide, slideIndex) => {
          const isActive = slideIndex === activeSlide;
          const isPrevious = slideIndex === previousSlide;

          return (
            <motion.img
              key={slide.src}
              src={slide.src}
              alt={isActive ? slide.alt : ''}
              aria-hidden={!isActive}
              loading="eager"
              fetchPriority={slideIndex === 0 ? 'high' : 'auto'}
              referrerPolicy="no-referrer"
              initial={false}
              animate={{ opacity: isActive || isPrevious ? 1 : 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              style={{
                zIndex: isActive ? 3 : isPrevious ? 2 : 1,
                pointerEvents: 'none',
              }}
              className={`absolute inset-0 h-full w-full object-cover ${slide.position}`}
            />
          );
        })}
        <div className="hero-overlay absolute inset-0 z-[4]" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_SETTLE }}
          >
            <h1 className="font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-[42px] lg:text-[54px]">
              Growing Today. Feeding Tomorrow.
            </h1>

            <p className="mt-4 max-w-xl font-sans text-[16px] leading-[1.6] text-[#EDF2F7] sm:mt-5 sm:text-[18px]">
              Poultry, livestock, fresh eggs, and seasonal agricultural produce supplied directly
              from TerraRise Ventures in Salima, Malawi.
            </p>

            <div className="mt-7 grid max-w-sm grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[100px] bg-[#E77B32] px-6 py-3.5 font-sans text-[15px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#CF6823]"
              >
                Explore
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[100px] bg-white/16 px-6 py-3.5 font-sans text-[15px] leading-none font-semibold text-white whitespace-nowrap backdrop-blur-sm transition-colors hover:bg-white/26"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
        <div
          className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2"
          role="group"
          aria-label="Hero image slides"
        >
          {HERO_SLIDES.map((slide, slideIndex) => (
            <span
              key={slide.src}
              aria-label={`Slide ${slideIndex + 1}${slideIndex === activeSlide ? ', active' : ''}`}
              aria-current={slideIndex === activeSlide ? 'true' : undefined}
              className={`h-2 w-2 rounded-full transition-opacity duration-200 ${
                slideIndex === activeSlide ? 'bg-white opacity-100' : 'bg-white opacity-50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Business Highlights Strip (#FFFFFF) — clean horizontal layout, zero cards */}
      <section aria-label="Business highlights" className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-[#17324D]/12 text-center sm:text-left">
            {SITE_CONFIG.businessHighlights.map((item, idx) => (
              <div
                key={item.label}
                className={
                  idx === 0
                    ? 'pr-2 sm:pr-8'
                    : idx === 1
                      ? 'px-2 sm:px-8'
                      : 'pl-2 sm:pl-8'
                }
              >
                <p className="tabular-nums font-display text-[22px] leading-none font-extrabold text-[#17324D] sm:text-[32px]">
                  {item.value}
                </p>
                <p className="mt-1.5 font-sans text-[12px] leading-snug text-[#566573] sm:text-[14px]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Product Categories Showcase (#F1F4F6) — Poultry, Livestock, Agricultural Produce */}
      <section className="bg-[#F1F4F6] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="font-sans text-[13px] font-semibold text-[#B85314]">
                What we supply
              </p>
              <h2 className="mt-1.5 font-display text-[26px] leading-[1.15] font-bold text-[#17324D] sm:text-[34px]">
                Poultry, livestock &amp; seasonal produce
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex w-fit shrink-0 cursor-pointer items-center rounded-[100px] font-sans text-[15px] font-semibold text-[#17324D] transition-colors hover:text-[#B85314]"
            >
              View full catalogue
            </button>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
            {PRODUCT_SECTIONS.map((section, idx) => (
              <Reveal key={section.id} delay={idx * 0.06} className="h-full">
                <button
                  type="button"
                  onClick={() => onNavigateCategory(section.id)}
                  className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[8px] bg-[#FFFFFF] text-left transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(23,50,77,0.09)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E6ECF2]">
                    <img
                      src={section.image}
                      alt={section.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-display text-[20px] font-bold text-[#17324D] transition-colors group-hover:text-[#B85314]">
                      {section.title}
                    </h3>
                    <p className="mt-2 font-sans text-[15px] leading-[1.55] text-[#303B45]">
                      {section.description}
                    </p>
                    <span className="mt-auto inline-flex items-center pt-4 font-sans text-[14px] font-semibold text-[#B85314]">
                      Browse {section.title}
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About the Farm (#FFFFFF) — real-image-ready editorial split (#about anchor) */}
      <section id="about" className="scroll-mt-20 bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[#F1F4F6]">
                <img
                  src={SITE_CONFIG.photos.broilersHouseWide}
                  alt="Interior view of broiler poultry house at TerraRise Ventures"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={0.08}>
              <p className="font-sans text-[13px] font-semibold text-[#B85314]">
                About the farm
              </p>
              <h2 className="mt-1.5 font-display text-[26px] leading-[1.15] font-bold text-[#17324D] sm:text-[34px]">
                Practical farming built for Salima households and local buyers.
              </h2>
              <p className="mt-4 font-sans text-[16px] leading-[1.65] text-[#303B45]">
                TerraRise Ventures operates an integrated agricultural and livestock business in
                Salima, central Malawi. We combine poultry housing, livestock care, and seasonal
                crop production so buyers can inquire and order directly from the people raising the
                food.
              </p>
              <p className="mt-3 font-sans text-[16px] leading-[1.65] text-[#303B45]">
                Availability follows natural farm batches and harvests — message us directly for
                current stock, pricing, and collection scheduling.
              </p>

              <div className="mt-7 grid max-w-md grid-cols-1 gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[100px] bg-[#17324D] px-6 py-3.5 font-sans text-[15px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#102438]"
                >
                  Contact our team
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Why Choose TerraRise (#F1F4F6) — clean editorial numbered strip, zero card clutter */}
      <section className="bg-[#F1F4F6] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-xl">
            <p className="font-sans text-[13px] font-semibold text-[#B85314]">
              Why choose TerraRise
            </p>
            <h2 className="mt-1.5 font-display text-[26px] leading-[1.15] font-bold text-[#17324D] sm:text-[34px]">
              Straightforward sourcing you can rely on
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#17324D]/12 pt-8 md:grid-cols-3 md:gap-10">
            {WHY_CHOOSE.map((benefit, idx) => (
              <Reveal key={benefit.index} delay={idx * 0.06}>
                <p className="tabular-nums font-display text-[14px] font-bold text-[#B85314]">
                  {benefit.index}
                </p>
                <h3 className="mt-2 font-display text-[20px] font-bold text-[#17324D]">
                  {benefit.title}
                </h3>
                <p className="mt-2 font-sans text-[15px] leading-[1.6] text-[#303B45]">
                  {benefit.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Products (#FFFFFF) — asymmetric lead feature + paired cards */}
      <section className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="font-sans text-[13px] font-semibold text-[#B85314]">
                Featured products
              </p>
              <h2 className="mt-1.5 font-display text-[26px] leading-[1.15] font-bold text-[#17324D] sm:text-[34px]">
                Popular products from the farm
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex w-fit shrink-0 cursor-pointer items-center rounded-[100px] font-sans text-[15px] font-semibold text-[#17324D] transition-colors hover:text-[#B85314]"
            >
              View all products
            </button>
          </Reveal>

          {/* Lead horizontal feature */}
          <Reveal className="mt-9 grid grid-cols-1 items-stretch overflow-hidden rounded-[8px] bg-[#F1F4F6] lg:grid-cols-12">
            <button
              type="button"
              onClick={() => onOpenProduct(broilers.id)}
              className="block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#E6ECF2] text-left lg:col-span-7 lg:aspect-auto lg:h-full"
              aria-label={`View ${broilers.name} details`}
            >
              <img
                src={broilers.image}
                alt={broilers.imageAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
              />
            </button>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
              <p className="font-sans text-[12px] font-semibold text-[#B85314]">
                {broilers.categoryLabel}
              </p>
              <button
                type="button"
                onClick={() => onOpenProduct(broilers.id)}
                className="mt-1.5 block cursor-pointer text-left"
              >
                <h3 className="font-display text-[24px] font-bold text-[#17324D] transition-colors hover:text-[#B85314] sm:text-[28px]">
                  {broilers.name}
                </h3>
              </button>
              <p className="mt-3 font-sans text-[15px] leading-[1.6] text-[#303B45]">
                {broilers.shortDescription}
              </p>

              <p className="mt-5 tabular-nums font-sans text-[17px] font-bold text-[#17324D]">
                {broilers.price}
              </p>
              {broilers.showPriceNote && (
                <p className="mt-0.5 font-sans text-[12px] text-[#566573]">
                  Confirm latest price on WhatsApp.
                </p>
              )}

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={buildWhatsAppUrl(broilers.whatsappInquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[100px] bg-[#E77B32] px-6 py-3.5 font-sans text-[15px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#CF6823]"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                  <span>Order</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenProduct(broilers.id)}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[100px] bg-[#17324D]/8 px-6 py-3.5 font-sans text-[15px] leading-none font-semibold text-[#17324D] whitespace-nowrap transition-colors hover:bg-[#17324D]/14"
                >
                  View details
                </button>
              </div>
            </div>
          </Reveal>

          {/* Paired editorial row */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-7 lg:gap-7">
            {[localChickens, eggs].map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onSelectProduct={onOpenProduct}
                surface="grey"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Farm Gallery (#F1F4F6) with interactive Lightbox */}
      <section className="bg-[#F1F4F6] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-xl">
            <p className="font-sans text-[13px] font-semibold text-[#B85314]">
              Gallery
            </p>
            <h2 className="mt-1.5 font-display text-[26px] leading-[1.15] font-bold text-[#17324D] sm:text-[34px]">
              Life on the farm
            </h2>
            <p className="mt-2 font-sans text-[15px] text-[#303B45]">
              Select any photograph to view it larger.
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <Reveal key={photo.title} delay={idx * 0.05} className={photo.spanClass}>
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className={`group relative block w-full cursor-pointer overflow-hidden rounded-[8px] bg-[#E6ECF2] text-left ${photo.aspectClass}`}
                  aria-label={`View larger photo: ${photo.title}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#102438]/85 via-[#102438]/35 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="font-display text-[16px] leading-snug font-semibold text-white">
                      {photo.title}
                    </p>
                    <p className="mt-0.5 font-sans text-[13px] text-[#E5ECF2]">
                      {photo.subtitle}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ (#FFFFFF) — clean hairline-ruled editorial layout */}
      <section className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-4">
              <p className="font-sans text-[13px] font-semibold text-[#B85314]">
                Frequently asked questions
              </p>
              <h2 className="mt-1.5 font-display text-[26px] leading-[1.15] font-bold text-[#17324D] sm:text-[32px]">
                Questions before you order
              </h2>
              <p className="mt-3 font-sans text-[15px] leading-[1.6] text-[#303B45]">
                Need something specific? Message our team directly on WhatsApp for quick answers.
              </p>
            </Reveal>

            <Reveal className="lg:col-span-8" delay={0.06}>
              <FaqAccordion />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. Location, Direct Contact & Careers Strip (#F1F4F6) */}
      <section className="bg-[#F1F4F6] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 items-center gap-8 rounded-[8px] bg-[#17324D] p-7 text-white sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-[#E77B32]">
                <MapPin className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                <span className="font-sans text-[13px] font-semibold">
                  {SITE_CONFIG.location}
                </span>
              </div>
              <h2 className="mt-2 font-display text-[26px] leading-[1.15] font-bold text-white sm:text-[32px]">
                Speak with our team directly
              </h2>
              <p className="mt-3 max-w-xl font-sans text-[15px] leading-[1.6] text-[#D7E1EA]">
                Pickup is available at the farm in Salima. Ask about delivery options, current
                batches, or farm viewing times via WhatsApp or phone ({SITE_CONFIG.phoneDisplay}).
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:ml-auto lg:max-w-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[100px] bg-[#E77B32] px-6 py-3.5 font-sans text-[15px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#CF6823]"
              >
                <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[100px] bg-white/14 px-6 py-3.5 font-sans text-[15px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-white/24"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call</span>
              </a>
            </div>
          </Reveal>

          <Reveal className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#17324D]/12 pt-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-[18px] font-bold text-[#17324D]">
                Interested in working with TerraRise Ventures?
              </h3>
              <p className="mt-0.5 font-sans text-[14px] text-[#303B45]">
                Explore roles in poultry care, livestock management, sales &amp; delivery, and
                internships.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('applications')}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[100px] bg-[#17324D] px-5 py-2.5 font-sans text-[14px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#102438]"
            >
              View openings
            </button>
          </Reveal>
        </div>
      </section>

      <ImageLightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
    </div>
  );
}
