import type { PageRoute } from './Navbar';

interface BreadcrumbSegment {
  label: string;
  page?: PageRoute;
}

interface BreadcrumbBarProps {
  page: PageRoute | 'product-detail';
  productName?: string;
  onNavigate: (page: PageRoute) => void;
}

export function BreadcrumbBar({ page, productName, onNavigate }: BreadcrumbBarProps) {
  const segments: BreadcrumbSegment[] =
    page === 'product-detail'
      ? [
          { label: 'Home', page: 'home' as const },
          { label: 'Products', page: 'products' as const },
          { label: productName ?? 'Product' },
        ]
      : [
          { label: 'Home', page: 'home' as const },
          { label: page[0].toUpperCase() + page.slice(1) },
        ];

  return (
    <nav
      aria-label="Breadcrumb"
      className="w-full border-b border-[#17324D]/8 bg-[#FFFFFF]"
    >
      <ol className="mx-auto flex min-h-11 max-w-6xl flex-wrap items-center gap-2 px-4 py-2 font-sans text-[14px] sm:px-6 lg:px-8">
        {segments.map((segment, index) => {
          const isCurrent = index === segments.length - 1;

          return (
            <li key={`${segment.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && (
                <span className="text-[#566573]/70" aria-hidden="true">
                  /
                </span>
              )}
              {segment.page !== undefined ? (
                <button
                  type="button"
                  onClick={() => onNavigate(segment.page!)}
                  className="min-h-7 cursor-pointer rounded-[4px] text-[#303B45] transition-colors hover:text-[#E07A2E]"
                >
                  {segment.label}
                </button>
              ) : (
                <span
                  aria-current={isCurrent ? 'page' : undefined}
                  className="min-h-7 inline-flex items-center text-[#566573]"
                >
                  {segment.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
