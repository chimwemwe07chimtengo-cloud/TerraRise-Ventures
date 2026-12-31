import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Navbar, type PageRoute } from './components/Navbar';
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
  if (raw === '#about') return { page: 'home' };
  const cleaned = raw.replace(/^#\/?/, '').trim();
  if (cleaned === 'about') return { page: 'home' };
  if (cleaned.startsWith('product/')) {
    const id = cleaned.replace('product/', '').toLowerCase();
    if (PRODUCTS.some((p) => p.id === id)) {
      return { page: 'product-detail', productId: id };
    }
  }
  const lower = cleaned.toLowerCase() as PageRoute;
  return { page: VALID_ROUTES.includes(lower) ? lower : 'home' };
}

function scrollToAboutAnchor() {
  const target = document.getElementById('about');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }
  return false;
}

export default function App() {
  const [route, setRoute] = useState<AppRouteState>(() => getRouteFromHash());
  const [productCategory, setProductCategory] = useState<ProductCategory>('all');
  const pendingAboutScroll = useRef(
    typeof window !== 'undefined' && window.location.hash.trim() === '#about'
  );

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.trim();
      if (hash === '#about') {
        pendingAboutScroll.current = true;
        setRoute({ page: 'home' });
        setTimeout(() => {
          if (pendingAboutScroll.current && scrollToAboutAnchor()) {
            pendingAboutScroll.current = false;
          }
        }, 120);
        return;
      }
      setRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route.page === 'home' && pendingAboutScroll.current) {
      const timer = window.setTimeout(() => {
        if (scrollToAboutAnchor()) {
          pendingAboutScroll.current = false;
        }
      }, 320);
      return () => window.clearTimeout(timer);
    }
  }, [route.page]);

  const handleNavigate = (page: PageRoute) => {
    if (page === 'about') {
      const nextHash = '#about';
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      if (route.page === 'home') {
        scrollToAboutAnchor();
      } else {
        pendingAboutScroll.current = true;
        setRoute({ page: 'home' });
      }
      return;
    }

    if (page === 'products') {
      setProductCategory('all');
    }

    pendingAboutScroll.current = false;
    setRoute({ page });
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateCategory = (category: ProductCategory) => {
    setProductCategory(category);
    pendingAboutScroll.current = false;
    setRoute({ page: 'products' });
    const nextHash = '#/products';
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProduct = (productId: string) => {
    pendingAboutScroll.current = false;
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
                  onNavigate={handleNavigate}
                  onOpenProduct={handleOpenProduct}
                  initialCategory={productCategory}
                  onCategoryChange={setProductCategory}
                />
              )}
              {route.page === 'product-detail' && route.productId && (
                <ProductDetailPage
                  productId={route.productId}
                  onBackToProducts={() => {
                    setRoute({ page: 'products' });
                    if (window.location.hash !== '#/products') {
                      window.history.pushState(null, '', '#/products');
                    }
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onBackToHome={() => handleNavigate('home')}
                />
              )}
              {route.page === 'applications' && <ApplicationsPage onNavigate={handleNavigate} />}
              {route.page === 'contact' && <ContactPage onNavigate={handleNavigate} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
