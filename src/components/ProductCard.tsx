import { useState } from 'react';
import { Sprout } from 'lucide-react';
import type { ProductItem } from '../data/products';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { WhatsAppIcon } from './SocialIcons';

interface ProductCardProps {
  product: ProductItem;
  onSelectProduct?: (productId: string) => void;
  /** Surface color of the card depending on parent section background */
  surface?: 'white' | 'grey';
}

export function ProductCard({
  product,
  onSelectProduct,
  surface = 'grey',
}: ProductCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(product.whatsappInquiry);
  const cardBg = surface === 'white' ? 'bg-[#FFFFFF]' : 'bg-[#F1F4F6]';

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[8px] ${cardBg} transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(23,50,77,0.09)]`}
    >
      {/* Consistent 4:3 image frame with clean fallback */}
      <button
        type="button"
        onClick={() => onSelectProduct?.(product.id)}
        className={`relative block aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#E6ECF2] text-left ${
          onSelectProduct ? 'cursor-pointer' : 'cursor-default'
        }`}
        aria-label={onSelectProduct ? `View ${product.name} details` : product.name}
      >
        {imgFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#E6ECF2] px-4 text-center text-[#17324D]">
            <Sprout className="h-7 w-7 text-[#E77B32]" aria-hidden="true" />
            <span className="font-sans text-[13px] font-medium">{product.name}</span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
              product.imagePosition ?? 'object-center'
            }`}
          />
        )}
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="font-sans text-[12px] leading-snug font-semibold text-[#B85314]">
          {product.categoryLabel}
        </p>

        <h3 className="mt-1 font-display text-[17px] leading-[1.25] font-bold text-[#17324D] sm:text-[19px]">
          {onSelectProduct ? (
            <button
              type="button"
              onClick={() => onSelectProduct(product.id)}
              className="cursor-pointer text-left transition-colors hover:text-[#B85314]"
            >
              {product.name}
            </button>
          ) : (
            product.name
          )}
        </h3>

        <p className="mt-2 line-clamp-3 font-sans text-[14px] leading-[1.55] text-[#303B45] sm:text-[15px]">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4">
          <p className="tabular-nums font-sans text-[15px] leading-snug font-bold text-[#17324D]">
            {product.price}
          </p>
          {product.showPriceNote && (
            <p className="mt-0.5 font-sans text-[12px] leading-snug text-[#566573]">
              Confirm latest price on WhatsApp.
            </p>
          )}

          <div className={`mt-3.5 grid gap-2 ${onSelectProduct ? 'grid-cols-2' : 'grid-cols-1'}`}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-[100px] bg-[#17324D] px-3 py-2.5 font-sans text-[14px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#E77B32]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Order</span>
            </a>
            {onSelectProduct && (
              <button
                type="button"
                onClick={() => onSelectProduct(product.id)}
                className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-[100px] bg-[#17324D]/8 px-3 py-2.5 font-sans text-[14px] leading-none font-semibold text-[#17324D] whitespace-nowrap transition-colors hover:bg-[#17324D]/14"
              >
                Details
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
