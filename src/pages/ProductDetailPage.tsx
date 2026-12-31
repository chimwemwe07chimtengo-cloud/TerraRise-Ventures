import { useState } from 'react';
import { Minus, Plus, Sprout } from 'lucide-react';
import { PRODUCTS, makeOrderMessage } from '../data/products';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { BackLink } from '../components/BackLink';
import { WhatsAppIcon } from '../components/SocialIcons';

interface ProductDetailPageProps {
  productId: string;
  onBackToProducts: () => void;
  onBackToHome: () => void;
}

export function ProductDetailPage({
  productId,
  onBackToProducts,
  onBackToHome,
}: ProductDetailPageProps) {
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];
  const [quantity, setQuantity] = useState(1);
  const [imgFailed, setImgFailed] = useState(false);

  const unitLabel = quantity === 1 ? product.unitSingular : product.unitPlural;
  const orderMessage = makeOrderMessage(
    product.name,
    quantity,
    product.unitSingular,
    product.unitPlural
  );
  const whatsappUrl = buildWhatsAppUrl(orderMessage);

  const decrement = () => setQuantity((q) => Math.max(1, q - 1));
  const increment = () => setQuantity((q) => Math.min(999, q + 1));

  return (
    <div className="w-full bg-[#F1F4F6] pb-24 text-[#303B45]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 pt-6 sm:px-6 lg:px-8">
        <BackLink label="Back to Home" onClick={onBackToHome} />
        <span className="text-[#17324D]/25" aria-hidden="true">/</span>
        <BackLink label="Back to Products" onClick={onBackToProducts} />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-[8px] bg-[#FFFFFF] lg:grid-cols-12">
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#E6ECF2] lg:col-span-7 lg:aspect-auto lg:min-h-[440px]">
            {imgFailed ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#E6ECF2] p-8 text-center text-[#17324D]">
                <Sprout className="h-8 w-8 text-[#E77B32]" aria-hidden="true" />
                <span className="font-sans text-[15px] font-medium">{product.name}</span>
              </div>
            ) : (
              <img
                src={product.image}
                alt={product.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'}`}
              />
            )}
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <p className="font-sans text-[13px] font-semibold text-[#B85314]">
              {product.categoryLabel}
            </p>

            <h1 className="mt-1.5 font-display text-[28px] leading-[1.12] font-extrabold text-[#17324D] sm:text-[36px]">
              {product.name}
            </h1>

            <p className="mt-4 tabular-nums font-sans text-[19px] font-bold text-[#17324D]">
              {product.price}
            </p>
            {product.showPriceNote && (
              <p className="mt-0.5 font-sans text-[13px] text-[#566573]">
                Confirm latest price and availability on WhatsApp.
              </p>
            )}

            <p className="mt-5 font-sans text-[15px] leading-[1.65] text-[#303B45] sm:text-[16px]">
              {product.shortDescription}
            </p>
            <p className="mt-3 font-sans text-[15px] leading-[1.65] italic text-[#303B45]">
              {product.details}
            </p>

            {/* Quantity selector */}
            <div className="mt-7 border-t border-[#17324D]/10 pt-6">
              <label
                htmlFor="product-quantity"
                className="block font-display text-[14px] font-semibold text-[#17324D]"
              >
                Quantity ({product.unitPlural})
              </label>

              <div className="mt-2.5 flex items-center gap-3">
                <div className="inline-flex items-center rounded-[100px] bg-[#F1F4F6]">
                  <button
                    type="button"
                    onClick={decrement}
                    aria-label="Decrease quantity"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[100px] text-[#17324D] transition-colors hover:bg-[#E2E8EE] disabled:opacity-40"
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <input
                    id="product-quantity"
                    type="number"
                    min={1}
                    max={999}
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (!Number.isNaN(val)) {
                        setQuantity(Math.min(999, Math.max(1, val)));
                      } else if (e.target.value === '') {
                        setQuantity(1);
                      }
                    }}
                    className="tabular-nums h-11 w-16 bg-transparent text-center font-sans text-[16px] font-semibold text-[#17324D] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={increment}
                    aria-label="Increase quantity"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[100px] text-[#17324D] transition-colors hover:bg-[#E2E8EE]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                {!(product.category === 'poultry' && product.id !== 'eggs') && (
                  <span className="font-sans text-[14px] text-[#566573]">{unitLabel}</span>
                )}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[100px] bg-[#E77B32] px-6 py-3.5 font-sans text-[15px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#CF6823]"
              >
                <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                <span>
                  Order {quantity} {unitLabel}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Sticky bottom Order bar — Product Detail pages ONLY */}
      <div className="fixed inset-x-0 bottom-0 z-40 bg-[#FFFFFF] px-4 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(23,50,77,0.09)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-display text-[15px] leading-tight font-bold text-[#17324D] sm:text-[17px]">
              {product.name}
            </p>
            <p className="tabular-nums truncate font-sans text-[13px] font-medium text-[#566573] sm:text-[14px]">
              {quantity} {unitLabel} · {product.price}
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-[100px] bg-[#17324D] px-5 py-2.5 font-sans text-[14px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#E77B32] sm:px-6 sm:text-[15px]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Order</span>
          </a>
        </div>
      </div>
    </div>
  );
}
