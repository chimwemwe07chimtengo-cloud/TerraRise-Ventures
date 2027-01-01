import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Navbar, type PageRoute } from './components/Navbar';
import { BreadcrumbBar } from './components/BreadcrumbBar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { ContactPage } from './pages/ContactPage';
import { PRODUCTS, type ProductCategory } from './data/products';

const VALID_ROUTES: PageRoute[] = ['home', 'about', 'products', 'applications', 'contact'];

interface AppRouteState {
  page: PageRoute | 'product-detail';
  productId?: string;
}

function getRouteFromHash(): AppRouteState {
  if (typeof window === 'undefined') return { page: 'home' };
  const raw = window.location.hash.trim();
  const cleaned = raw.replace(/^#\/?/, '').trim();
  if (cleaned.startsWith('product/')) {
    const id = cleaned.replace('product/', '').toLowerCase();
    if (PRODUCTS.some((p) => p.id === id)) {
      return { page: 'product-detail', productId: id };
    }
  }
  const lower = cleaned.toLowerCase() as PageRoute;
  return { page: VALID_ROUTES.includes(lower) ? lower : 'home' };
}

export default function App() {
  const [route, setRoute] = useState<AppRouteState>(() => getRouteFromHash());
  const [productCategory, setProductCategory] = useState<ProductCategory>('all');
  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    if (page === 'products') {
      setProductCategory('all');
    }

    setRoute({ page });
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateCategory = (category: ProductCategory) => {
    setProductCategory(category);
    setRoute({ page: 'products' });
    const nextHash = '#/products';
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProduct = (productId: string) => {
    setRoute({ page: 'product-detail', productId });
    const nextHash = `#/product/${productId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navActivePage: PageRoute =
    route.page === 'product-detail' ? 'products' : route.page;

  const animationKey =
    route.page === 'product-detail' ? `product-${route.productId}` : route.page;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#303B45]">
        <Navbar activePage={navActivePage} onNavigate={handleNavigate} />
        {route.page !== 'home' && (
          <BreadcrumbBar
            page={route.page}
            productName={
              route.page === 'product-detail'
                ? PRODUCTS.find((product) => product.id === route.productId)?.name
                : undefined
            }
            onNavigate={handleNavigate}
          />
        )}

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={animationKey}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {route.page === 'home' && (
                <HomePage
                  onNavigate={handleNavigate}
                  onNavigateCategory={handleNavigateCategory}
                  onOpenProduct={handleOpenProduct}
                />
              )}
              {route.page === 'about' && <AboutPage onNavigate={handleNavigate} />}
              {route.page === 'products' && (
                <ProductsPage
                  onOpenProduct={handleOpenProduct}
                  initialCategory={productCategory}
                  onCategoryChange={setProductCategory}
                />
              )}
              {route.page === 'product-detail' && route.productId && (
                <ProductDetailPage productId={route.productId} />
              )}
              {route.page === 'applications' && <ApplicationsPage />}
              {route.page === 'contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
