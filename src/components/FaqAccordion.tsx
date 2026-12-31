import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

const FAQ_ITEMS = [
  {
    id: 'minimum-order',
    question: 'What is the minimum order?',
    answer:
      'Minimum quantities vary by product. Message us on WhatsApp with the item and quantity you need, and our team will confirm.',
  },
  {
    id: 'delivery',
    question: 'Do you deliver?',
    answer:
      'Pickup is available directly at the farm in Salima. Delivery can be arranged in Salima and nearby areas — please confirm availability and cost when inquiring.',
  },
  {
    id: 'payment',
    question: 'How do I pay?',
    answer:
      'Payment options (such as cash on collection or mobile money) are confirmed directly with our team when arranging your order on WhatsApp.',
  },
  {
    id: 'chicken-format',
    question: 'Do you sell live or dressed chicken?',
    answer:
      'Please confirm current live and dressed broiler options when placing your order on WhatsApp so we can prepare your preferred option.',
  },
  {
    id: 'apply',
    question: 'How do I apply for a job or internship?',
    answer:
      'Visit the Applications page, choose a role, and send your details via WhatsApp or email. You can attach your CV document directly before sending.',
  },
];

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#17324D]/12 border-t border-b border-[#17324D]/12">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-display text-[17px] leading-[1.35] font-semibold text-[#17324D] transition-colors hover:text-[#B85314]"
            >
              <span>{item.question}</span>
              <span className="shrink-0 text-[#E77B32]" aria-hidden="true">
                {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-5 font-sans text-[15px] leading-[1.65] text-[#303B45]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
