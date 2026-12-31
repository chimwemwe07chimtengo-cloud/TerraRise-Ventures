import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG, buildMailtoUrl, buildWhatsAppUrl } from '../data/siteConfig';
import { TerraRiseLogo } from './TerraRiseLogo';
import { FacebookIcon, WhatsAppIcon } from './SocialIcons';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.generalInquiryMessage);
  const mailUrl = buildMailtoUrl(
    SITE_CONFIG.generalEmail,
    'Inquiry — TerraRise Ventures',
    'Hello TerraRise Ventures,\n\nI would like to inquire about your products.\n'
  );

  return (
    <footer className="bg-[#17324D] text-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10">
          {/* Brand overview */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="w-fit cursor-pointer rounded-[4px]"
              aria-label="TerraRise Ventures Home"
            >
              <TerraRiseLogo variant="full" className="h-[72px] w-auto shrink-0" />
            </button>
            <p className="mt-4 max-w-sm font-sans text-[15px] leading-[1.6] text-[#D7E1EA]">
              Agricultural and livestock farming in Salima, Malawi, supplying poultry, livestock,
              eggs, and fresh seasonal produce through direct inquiry.
            </p>
            <div className="mt-5 flex items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message TerraRise Ventures on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[100px] bg-white/10 text-white transition-colors hover:bg-[#E77B32]"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TerraRise Ventures on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[100px] bg-white/10 text-white transition-colors hover:bg-[#E77B32]"
              >
                <FacebookIcon className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h2 className="font-display text-[14px] font-semibold tracking-[0.01em] text-white">
              Quick Links
            </h2>
            <nav aria-label="Footer quick links" className="mt-4">
              <ul className="flex flex-col gap-3 font-sans text-[15px] text-[#D7E1EA]">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About' },
                  { id: 'products', label: 'Products' },
                  { id: 'applications', label: 'Applications' },
                  { id: 'contact', label: 'Contact' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.id as PageRoute)}
                      className="cursor-pointer whitespace-nowrap transition-colors hover:text-[#E77B32]"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact details */}
          <div className="md:col-span-4">
            <h2 className="font-display text-[14px] font-semibold tracking-[0.01em] text-white">
              Contact
            </h2>
            <ul className="mt-4 flex flex-col gap-3 font-sans text-[15px] text-[#D7E1EA]">
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E77B32]" aria-hidden="true" />
                  <span className="contact-number font-medium text-white">
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#E77B32]" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li className="min-w-0">
                <a
                  href={mailUrl}
                  className="inline-flex max-w-full items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#E77B32]" aria-hidden="true" />
                  <span className="whitespace-nowrap [overflow-wrap:normal] [word-break:keep-all] text-white">
                    {SITE_CONFIG.generalEmail}
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E77B32]" aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#E77B32]" aria-hidden="true" />
                <span>{SITE_CONFIG.visitingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/12 pt-6 font-sans text-[13px] text-[#B8C7D6]">
          <p>
            © {year} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
