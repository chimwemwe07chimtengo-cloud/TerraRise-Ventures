import { SITE_CONFIG } from '../data/siteConfig';
import { BackLink } from '../components/BackLink';
import { Reveal } from '../components/Reveal';
import type { PageRoute } from '../components/Navbar';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="w-full bg-[#FFFFFF] text-[#303B45]">
      {/* Page header */}
      <section className="bg-[#F1F4F6] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BackLink label="Back to Home" onClick={() => onNavigate('home')} className="mb-4" />
          <Reveal>
            <p className="font-sans text-[13px] font-semibold text-[#B85314]">About</p>
            <h1 className="mt-1.5 max-w-3xl font-display text-[30px] leading-[1.12] font-extrabold text-[#17324D] sm:text-[42px]">
              TerraRise Ventures in Salima, Malawi.
            </h1>
            <p className="mt-3 max-w-2xl font-sans text-[16px] leading-[1.6] text-[#303B45]">
              An integrated agricultural and livestock business covering poultry, livestock, eggs, and
              seasonal produce through direct customer communication.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Band 1 */}
      <section className="bg-[#FFFFFF] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[#F1F4F6]">
                <img
                  src={SITE_CONFIG.photos.broilersHouseWide}
                  alt="Broiler poultry house interior"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={0.06}>
              <p className="font-sans text-[13px] font-semibold text-[#B85314]">
                Poultry operations
              </p>
              <h2 className="mt-1.5 font-display text-[26px] leading-[1.15] font-bold text-[#17324D] sm:text-[32px]">
                Broilers, layers, local chickens &amp; eggs.
              </h2>
              <p className="mt-4 font-sans text-[16px] leading-[1.65] text-[#303B45]">
                Our poultry work in Salima includes broiler chickens, laying hens, indigenous black
                local chickens, and egg trays supplied directly to households and local buyers.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Band 2 */}
      <section className="bg-[#F1F4F6] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="order-2 lg:order-1 lg:col-span-6">
              <p className="font-sans text-[13px] font-semibold text-[#B85314]">
                Livestock &amp; produce
              </p>
              <h2 className="mt-1.5 font-display text-[26px] leading-[1.15] font-bold text-[#17324D] sm:text-[32px]">
                Serving households and local buyers.
              </h2>
              <p className="mt-4 font-sans text-[16px] leading-[1.65] text-[#303B45]">
                Alongside poultry, our catalogue covers pigs, goats, and cattle, as well as
                tomatoes, bananas, and other seasonal agricultural produce. Availability follows
                natural farm cycles and is confirmed directly before collection.
              </p>
            </Reveal>

            <Reveal className="order-1 lg:order-2 lg:col-span-6" delay={0.06}>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[#E6ECF2]">
                <img
                  src={SITE_CONFIG.photos.categoryLivestock}
                  alt="Cattle and goats grazing on sunlit pasture"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Band 3 */}
      <section className="bg-[#FFFFFF] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[#F1F4F6]">
                <img
                  src={SITE_CONFIG.photos.localChickens}
                  alt="Black local chickens around a poultry feeder"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_72%]"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={0.06}>
              <p className="font-sans text-[13px] font-semibold text-[#B85314]">
                Salima, Malawi
              </p>
              <h2 className="mt-1.5 font-display text-[26px] leading-[1.15] font-bold text-[#17324D] sm:text-[32px]">
                Direct communication on every order.
              </h2>
              <p className="mt-4 font-sans text-[16px] leading-[1.65] text-[#303B45]">
                Reach us by phone, WhatsApp, email, or Facebook to confirm availability, latest
                pricing, and collection or delivery arrangements.
              </p>
              <div className="mt-7 grid max-w-md grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[100px] bg-[#E77B32] px-6 py-3.5 font-sans text-[15px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#CF6823]"
                >
                  Explore Products
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[100px] bg-[#F1F4F6] px-6 py-3.5 font-sans text-[15px] leading-none font-semibold text-[#17324D] whitespace-nowrap transition-colors hover:bg-[#E2E8EE]"
                >
                  Contact Us
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
