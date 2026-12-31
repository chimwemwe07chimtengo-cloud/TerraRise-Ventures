import { useRef, useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { SITE_CONFIG, buildMailtoUrl, buildWhatsAppUrl } from '../data/siteConfig';
import { BackLink } from '../components/BackLink';
import { Reveal } from '../components/Reveal';
import { WhatsAppIcon } from '../components/SocialIcons';
import type { PageRoute } from '../components/Navbar';

interface ApplicationsPageProps {
  onNavigate: (page: PageRoute) => void;
}

const OPEN_ROLES = [
  {
    name: 'Poultry Attendant',
    meta: 'Full-time · Salima',
    description: 'Feeding, cleaning, watering, and daily care for broiler and layer flocks.',
    requirements: 'Practical poultry experience preferred; attention to cleanliness and routine.',
  },
  {
    name: 'Farm Worker',
    meta: 'Full-time · Salima',
    description: 'Caring for pigs, goats, and cattle, plus general crop and grounds work.',
    requirements: 'Reliable, comfortable with physical outdoor work and livestock handling.',
  },
  {
    name: 'Sales & Delivery',
    meta: 'Full-time · Salima',
    description: 'Coordinating egg and produce sales, assisting customers, and local deliveries.',
    requirements: 'Clear communication, trustworthy handling of orders and payments.',
  },
  {
    name: 'Internship',
    meta: 'Internship · Salima',
    description: 'Hands-on learning opportunity across poultry, livestock, and seasonal crops.',
    requirements: 'Open to agriculture or livestock students seeking practical farm experience.',
  },
];

export function ApplicationsPage({ onNavigate }: ApplicationsPageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const formSectionRef = useRef<HTMLElement | null>(null);
  const noteTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleApplyForRole = (roleName: string) => {
    setSelectedRole(roleName);
    setNote(`I am applying for ${roleName}. `);
    setError(null);
    setFeedback(null);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      const textarea = noteTextareaRef.current;
      if (textarea) {
        textarea.focus();
        const len = textarea.value.length;
        textarea.setSelectionRange(len, len);
      }
    }, 400);
  };

  const buildApplicationMessage = () => {
    const lines = [
      'Hello TerraRise Ventures,',
      '',
      'I would like to apply for a position.',
      `Full Name: ${fullName.trim() || '[Your Name]'}`,
    ];
    if (selectedRole) {
      lines.push(`Role: ${selectedRole}`);
    }
    if (phone.trim()) {
      lines.push(`Phone Number: ${phone.trim()}`);
    }
    if (note.trim()) {
      lines.push(`Message: ${note.trim()}`);
    }
    lines.push('', 'I can attach my CV document directly if available.');
    return lines.join('\n');
  };

  const handleChannelClick = (channel: 'whatsapp' | 'email') => {
    if (!fullName.trim()) {
      setError('Please enter your full name before opening WhatsApp or email.');
      setFeedback(null);
      return false;
    }
    if (!note.trim()) {
      setError('Please add a brief note about the role you are applying for and your experience.');
      setFeedback(null);
      return false;
    }
    setError(null);
    setFeedback(
      channel === 'whatsapp'
        ? 'Draft prepared for WhatsApp. Your application is not sent yet — please review and press Send in WhatsApp (you can attach your CV there).'
        : `Draft prepared for ${SITE_CONFIG.careersEmail}. Your application is not sent yet — please review and press Send in your email app (you can attach your CV there).`
    );
    return true;
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleChannelClick('whatsapp');
  };

  const preparedBody = buildApplicationMessage();
  const preparedSubject = `Application${fullName.trim() ? ` — ${fullName.trim()}` : ''} — TerraRise Ventures`;
  const preparedWhatsAppUrl = buildWhatsAppUrl(preparedBody);
  const preparedEmailUrl = buildMailtoUrl(SITE_CONFIG.careersEmail, preparedSubject, preparedBody);

  const rolePlaceholder = selectedRole ?? '[role]';
  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello TerraRise Ventures, I want to apply for ${rolePlaceholder}. My name is `
  );
  const quickEmailUrl = buildMailtoUrl(
    SITE_CONFIG.careersEmail,
    `Application: ${rolePlaceholder}`,
    `Hello TerraRise Ventures,\n\nI want to apply for ${rolePlaceholder}. My name is `
  );

  return (
    <div className="w-full bg-[#FFFFFF] text-[#303B45]">
      {/* Page Header */}
      <section className="bg-[#F1F4F6] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BackLink label="Back to Home" onClick={() => onNavigate('home')} className="mb-4" />
          <Reveal>
            <p className="font-sans text-[13px] font-semibold text-[#B85314]">Applications</p>
            <h1 className="mt-1.5 font-display text-[30px] leading-[1.12] font-extrabold text-[#17324D] sm:text-[42px]">
              Work with us.
            </h1>
            <p className="mt-3 max-w-2xl font-sans text-[16px] leading-[1.6] text-[#303B45]">
              Explore open roles and internships at TerraRise Ventures in Salima, then prepare your
              application to send via WhatsApp or email.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Open Roles — clean borderless grey surface cards on White */}
      <section className="bg-[#FFFFFF] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-sans text-[13px] font-semibold text-[#B85314]">Open roles</p>
            <h2 className="mt-1.5 font-display text-[26px] leading-[1.15] font-bold text-[#17324D] sm:text-[32px]">
              Current positions &amp; internships
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
            {OPEN_ROLES.map((role, idx) => {
              const isSelected = selectedRole === role.name;
              return (
                <Reveal key={role.name} delay={idx * 0.04} className="h-full">
                  <article className="flex h-full flex-col rounded-[8px] bg-[#F1F4F6] p-6 transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(23,50,77,0.08)]">
                    <h3 className="font-display text-[20px] font-bold text-[#17324D]">
                      {role.name}
                    </h3>
                    <p className="mt-2 font-sans text-[15px] leading-[1.55] text-[#303B45]">
                      {role.description}
                    </p>
                    <p className="mt-2.5 font-sans text-[13px] font-medium italic text-[#566573]">
                      {role.meta}
                    </p>
                    <p className="mt-2 font-sans text-[13px] leading-[1.55] text-[#566573]">
                      {role.requirements}
                    </p>
                    <div className="mt-auto pt-5">
                      <button
                        type="button"
                        onClick={() => handleApplyForRole(role.name)}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[100px] px-5 py-2.5 font-sans text-[14px] leading-none font-semibold whitespace-nowrap transition-colors ${
                          isSelected
                            ? 'bg-[#E77B32] text-white hover:bg-[#CF6823]'
                            : 'bg-[#17324D] text-white hover:bg-[#E77B32]'
                        }`}
                      >
                        {isSelected ? 'Selected — Complete below' : 'Apply for this role'}
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Apply — Two quick action cards on Cool Grey */}
      <section className="bg-[#F1F4F6] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-sans text-[13px] font-semibold text-[#B85314]">How to apply</p>
            <h2 className="mt-1.5 font-display text-[24px] leading-[1.15] font-bold text-[#17324D] sm:text-[28px]">
              Send directly via WhatsApp or email
            </h2>
          </Reveal>

          <Reveal className="mt-6 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2" delay={0.04}>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-[8px] bg-[#FFFFFF] px-5 py-4 transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(23,50,77,0.09)]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#F1F4F6]">
                <WhatsAppIcon className="h-5 w-5 text-[#17324D]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-[15px] leading-snug font-bold text-[#17324D]">
                  Apply via WhatsApp
                </span>
                <span className="mt-0.5 block font-sans text-[13px] text-[#566573]">
                  Fastest reply — tap to draft
                </span>
              </span>
            </a>

            <a
              href={quickEmailUrl}
              className="flex items-center gap-3.5 rounded-[8px] bg-[#FFFFFF] px-5 py-4 transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(23,50,77,0.09)]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#F1F4F6]">
                <Mail className="h-5 w-5 text-[#17324D]" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-[15px] leading-snug font-bold text-[#17324D]">
                  Apply by Email
                </span>
                <span className="mt-0.5 block overflow-x-auto font-sans text-[13px] whitespace-nowrap text-[#566573] [overflow-wrap:normal] [word-break:keep-all]">
                  {SITE_CONFIG.careersEmail}
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Application Form (#FFFFFF) */}
      <section ref={formSectionRef} className="scroll-mt-20 bg-[#FFFFFF] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-4">
              <p className="font-sans text-[13px] font-semibold text-[#B85314]">
                Application
              </p>
              <h2 className="mt-1.5 font-display text-[26px] leading-[1.15] font-bold text-[#17324D] sm:text-[32px]">
                Send a short introduction
              </h2>
              <p className="mt-3 font-sans text-[15px] leading-[1.6] text-[#303B45]">
                No CV ready? Briefly describe your experience below. This form prepares a message
                you will need to press Send on inside WhatsApp or your email app.
              </p>
            </Reveal>

            <Reveal className="lg:col-span-8" delay={0.06}>
              <form onSubmit={handleFormSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="applicant-name"
                      className="block font-display text-[14px] font-semibold text-[#17324D]"
                    >
                      Your full name
                    </label>
                    <input
                      id="applicant-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. John Banda"
                      className="mt-2 w-full rounded-[4px] bg-[#F1F4F6] px-4 py-3.5 font-sans text-[15px] text-[#17324D] placeholder:text-[#6B7A88]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="applicant-phone"
                      className="block font-display text-[14px] font-semibold text-[#17324D]"
                    >
                      Your phone number
                    </label>
                    <input
                      id="applicant-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0992 75 10 21"
                      className="contact-number mt-2 w-full rounded-[4px] bg-[#F1F4F6] px-4 py-3.5 font-sans text-[15px] text-[#17324D] placeholder:text-[#6B7A88]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="applicant-note"
                    className="block font-display text-[14px] font-semibold text-[#17324D]"
                  >
                    Tell us about yourself
                  </label>
                  <textarea
                    ref={noteTextareaRef}
                    id="applicant-note"
                    rows={4}
                    required
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Role you are applying for and any relevant experience..."
                    className="mt-2 w-full rounded-[4px] bg-[#F1F4F6] px-4 py-3.5 font-sans text-[15px] text-[#17324D] placeholder:text-[#6B7A88]"
                  />
                </div>

                {error && (
                  <p role="alert" className="font-sans text-[14px] font-semibold text-[#A62B2B]">
                    {error}
                  </p>
                )}

                {feedback && (
                  <p
                    role="status"
                    className="rounded-[4px] bg-[#F1F4F6] px-4 py-3 font-sans text-[14px] leading-relaxed text-[#17324D]"
                  >
                    {feedback}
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
