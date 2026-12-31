import { useState, type FormEvent } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG, buildMailtoUrl, buildWhatsAppUrl } from '../data/siteConfig';
import { BackLink } from '../components/BackLink';
import { Reveal } from '../components/Reveal';
import { FacebookIcon, WhatsAppIcon } from '../components/SocialIcons';
import type { PageRoute } from '../components/Navbar';

interface ContactPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const formatMessage = () =>
    [
      'Hello TerraRise Ventures,',
      '',
      `Name: ${name.trim()}`,
      `Contact: ${contact.trim() || 'Not provided'}`,
      '',
      message.trim(),
    ].join('\n');

  const handleChannelClick = (channel: 'whatsapp' | 'email') => {
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message before opening WhatsApp or email.');
      setStatus(null);
      return false;
    }
    setError(null);
    setStatus(
      channel === 'whatsapp'
        ? 'Draft prepared for WhatsApp. Your message is not sent yet — please review and press Send in WhatsApp.'
        : `Draft prepared for ${SITE_CONFIG.generalEmail}. Your message is not sent yet — please review and press Send in your email app.`
    );
    return true;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleChannelClick('whatsapp');
  };

  const preparedBody = formatMessage();
  const preparedWhatsAppUrl = buildWhatsAppUrl(preparedBody);
  const preparedEmailUrl = buildMailtoUrl(
    SITE_CONFIG.generalEmail,
    `Inquiry${name.trim() ? ` — ${name.trim()}` : ''} — TerraRise Ventures`,
    preparedBody
  );

  const whatsappDirectUrl = buildWhatsAppUrl(SITE_CONFIG.generalInquiryMessage);
  const emailDirectUrl = buildMailtoUrl(
    SITE_CONFIG.generalEmail,
    'Inquiry — TerraRise Ventures',
    'Hello TerraRise Ventures,\n\nI would like to get in touch regarding your farm.\n'
  );

  return (
    <div className="w-full bg-[#FFFFFF] text-[#303B45]">
      {/* Page Header */}
      <section className="bg-[#F1F4F6] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BackLink label="Back to Home" onClick={() => onNavigate('home')} className="mb-4" />
          <Reveal>
            <p className="font-sans text-[13px] font-semibold text-[#B85314]">Contact</p>
            <h1 className="mt-1.5 font-display text-[30px] leading-[1.12] font-extrabold text-[#17324D] sm:text-[42px]">
              Get in touch.
            </h1>
            <p className="mt-3 max-w-2xl font-sans text-[16px] leading-[1.6] text-[#303B45]">
              Reach TerraRise Ventures directly by phone, WhatsApp, email, or Facebook to confirm
              product availability, prices, and collection in Salima.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Directory & Inquiry Form */}
      <section className="bg-[#FFFFFF] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Clean tonal contact rows */}
            <Reveal className="lg:col-span-5">
              <h2 className="font-display text-[22px] font-bold text-[#17324D]">
                Contact details
              </h2>

              <div className="mt-5 space-y-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-3.5 rounded-[8px] bg-[#F1F4F6] px-4 py-3.5 transition-shadow duration-200 hover:shadow-[0_10px_24px_rgba(23,50,77,0.08)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#FFFFFF]">
                    <Phone className="h-5 w-5 text-[#17324D]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-sans text-[12px] text-[#566573]">Phone</span>
                    <span className="contact-number mt-0.5 block font-sans text-[15px] font-semibold text-[#17324D]">
                      {SITE_CONFIG.phoneDisplay}
                    </span>
                  </span>
                </a>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-[8px] bg-[#F1F4F6] px-4 py-3.5 transition-shadow duration-200 hover:shadow-[0_10px_24px_rgba(23,50,77,0.08)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#FFFFFF]">
                    <WhatsAppIcon className="h-5 w-5 text-[#17324D]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-sans text-[12px] text-[#566573]">WhatsApp</span>
                    <span className="contact-number mt-0.5 block font-sans text-[15px] font-semibold text-[#17324D]">
                      {SITE_CONFIG.phoneDisplay}
                    </span>
                  </span>
                </a>

                <a
                  href={emailDirectUrl}
                  className="flex items-center gap-3.5 rounded-[8px] bg-[#F1F4F6] px-4 py-3.5 transition-shadow duration-200 hover:shadow-[0_10px_24px_rgba(23,50,77,0.08)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#FFFFFF]">
                    <Mail className="h-5 w-5 text-[#17324D]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-sans text-[12px] text-[#566573]">Email</span>
                    <span className="mt-0.5 block overflow-x-auto font-sans text-[15px] font-semibold whitespace-nowrap text-[#17324D] [overflow-wrap:normal] [word-break:keep-all]">
                      {SITE_CONFIG.generalEmail}
                    </span>
                  </span>
                </a>

                <a
                  href={SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-[8px] bg-[#F1F4F6] px-4 py-3.5 transition-shadow duration-200 hover:shadow-[0_10px_24px_rgba(23,50,77,0.08)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#FFFFFF]">
                    <FacebookIcon className="h-5 w-5 text-[#17324D]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-sans text-[12px] text-[#566573]">Facebook</span>
                    <span className="mt-0.5 block font-sans text-[15px] font-semibold text-[#17324D]">
                      TerraRise Ventures
                    </span>
                  </span>
                </a>

                {/* Non-clickable Location & Hours rows (no chevron arrow) */}
                <div className="flex items-center gap-3.5 rounded-[8px] bg-[#F1F4F6] px-4 py-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#FFFFFF]">
                    <MapPin className="h-5 w-5 text-[#17324D]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-sans text-[12px] text-[#566573]">Location</span>
                    <span className="mt-0.5 block font-sans text-[15px] font-semibold text-[#17324D]">
                      {SITE_CONFIG.location}
                    </span>
                  </span>
                </div>

                <div className="flex items-center gap-3.5 rounded-[8px] bg-[#F1F4F6] px-4 py-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#FFFFFF]">
                    <Clock className="h-5 w-5 text-[#17324D]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-sans text-[12px] text-[#566573]">Hours</span>
                    <span className="mt-0.5 block font-sans text-[15px] font-semibold text-[#17324D]">
                      {SITE_CONFIG.visitingHours}
                    </span>
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.06}>
              <h2 className="font-display text-[22px] font-bold text-[#17324D]">
                Send a message
              </h2>
              <p className="mt-2 font-sans text-[15px] leading-[1.6] text-[#303B45]">
                Write your inquiry below. Clicking a button prepares a draft for you to review and
                send inside WhatsApp or your email app.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-display text-[14px] font-semibold text-[#17324D]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-[4px] bg-[#F1F4F6] px-4 py-3.5 font-sans text-[15px] text-[#17324D] placeholder:text-[#6B7A88]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block font-display text-[14px] font-semibold text-[#17324D]"
                    >
                      Your phone or email
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="Your number or email"
                      className="mt-2 w-full rounded-[4px] bg-[#F1F4F6] px-4 py-3.5 font-sans text-[15px] text-[#17324D] placeholder:text-[#6B7A88]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-display text-[14px] font-semibold text-[#17324D]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you need, e.g. 2 trays of eggs or 5 broilers"
                    className="mt-2 w-full rounded-[4px] bg-[#F1F4F6] px-4 py-3.5 font-sans text-[15px] text-[#17324D] placeholder:text-[#6B7A88]"
                  />
                </div>

                {error && (
                  <p role="alert" className="font-sans text-[14px] font-semibold text-[#A62B2B]">
                    {error}
                  </p>
                )}

                {status && (
                  <p
                    role="status"
                    className="rounded-[4px] bg-[#F1F4F6] px-4 py-3 font-sans text-[14px] leading-relaxed text-[#17324D]"
                  >
                    {status}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!handleChannelClick('whatsapp')) {
                        e.preventDefault();
                      }
                    }}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[100px] bg-[#E77B32] px-6 py-3.5 font-sans text-[15px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#CF6823]"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                    <span>Send WhatsApp Message</span>
                  </a>

                  <a
                    href={preparedEmailUrl}
                    onClick={(e) => {
                      if (!handleChannelClick('email')) {
                        e.preventDefault();
                      }
                    }}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[100px] bg-[#17324D] px-6 py-3.5 font-sans text-[15px] leading-none font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#102438]"
                  >
                    <Mail className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                    <span>Send Email Message</span>
                  </a>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
