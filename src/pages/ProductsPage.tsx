import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  PRODUCT_SECTIONS,
  type ProductCategory,
} from '../data/products';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { BackLink } from '../components/BackLink';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { WhatsAppIcon } from '../components/SocialIcons';
import type { PageRoute } from '../components/Navbar';

interface ProductsPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenProduct: (productId: string) => void;
  initialCategory?: ProductCategory;
  onCategoryChange?: (category: ProductCategory) => void;
}

export function ProductsPage({
  onNavigate,
  onOpenProduct,
  initialCategory = 'all',
  onCategoryChange,
}: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(initialCategory);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const handleSelectCategory = (category: ProductCategory) => {
    setSelectedCategory(category);
    onCategoryChange?.(category);
  };

  const visibleSections =
    selectedCategory === 'all'
      ? PRODUCT_SECTIONS
      : PRODUCT_SECTIONS.filter((section) => section.id === selectedCategory);

  const generalInquiryUrl = buildWhatsAppUrl(SITE_CONFIG.generalInquiryMessage);

  return (
    <div className="w-full bg-[#FFFFFF] text-[#303B45]">
      {/* Page Header */}
      <section className="bg-[#F1F4F6] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BackLink label="Back to Home" onClick={() => onNavigate('home')} className="mb-4" />
          <Reveal>
            <p className="font-sans text-[13px] font-semibold text-[#B85314]">Products</p>
            <h1 className="mt-1.5 max-w-2xl font-display text-[30px] leading-[1.12] font-extrabold text-[#17324D] sm:text-[42px]">
              Poultry, livestock &amp; agricultural produce.
            </h1>
            <p className="mt-3 max-w-2xl font-sans text-[16px] leading-[1.6] text-[#303B45]">
              Browse our catalogue below. Select Details to choose a quantity, or tap Order to
              message us on WhatsApp directly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter Bar + Responsive Catalogue Grid */}
      <section className="bg-[#FFFFFF] pt-8 pb-20 sm:pt-10 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-[#17324D]/10 pb-4">
            <div
              className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto py-1"
              role="tablist"
              aria-label="Filter products by category"
            >
              {PRODUCT_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(category.id)}
                    className={`relative inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center rounded-[100px] px-4 py-2 font-sans text-[14px] leading-none font-semibold whitespace-nowrap transition-colors sm:px-5 sm:text-[15px] ${
                      isActive
                        ? 'text-white'
                        : 'bg-[#F1F4F6] text-[#303B45] hover:bg-[#E2E8EE] hover:text-[#17324D]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="product-tab-bg"
                        aria-hidden="true"
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 rounded-[100px] bg-[#17324D]"
                      />
                    )}
                    <span className="relative z-10">{category.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 space-y-14">
            {visibleSections.map((section) => {
              const items = PRODUCTS.filter((p) => p.category === section.id);
              return (
                <section key={section.id} aria-labelledby={`heading-${section.id}`}>
                  <Reveal className="pb-6">
                    <h2
                      id={`heading-${section.id}`}
                      className="font-display text-[24px] leading-[1.15] font-bold text-[#17324D] sm:text-[30px]"
                    >
                      {section.title}
                    </h2>
                    <p className="mt-1.5 font-sans text-[15px] text-[#566573]">
                      {section.description}
                    </p>
                  </Reveal>

                  {/* 1 col on narrow phones (<420px), 2 cols on suitable mobile/tablet, 3 cols on desktop */}
                  <div className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                    {items.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onSelectProduct={onOpenProduct}
                        surface="grey"
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compact Floating WhatsApp Inquiry action (hidden on product detail pages) */}
      <a
        href={generalInquiryUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Inquire on WhatsApp"
        className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[100px] bg-[#E77B32] px-4 py-2.5 font-sans text-[14px] leading-none font-semibold text-white whitespace-nowrap shadow-[0_8px_24px_rgba(23,50,77,0.2)] transition-colors hover:bg-[#CF6823] sm:right-6 sm:bottom-6"
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0" />
        <span>Inquire</span>
      </a>
    </div>
  );
}
