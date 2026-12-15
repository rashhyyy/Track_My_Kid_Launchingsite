import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Plus } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqGroup {
  category: string;
  items: FaqItem[];
}

const faqGroups: FaqGroup[] = [
  {
    category: 'GENERAL',
    items: [
      {
        id: 'what-is-track-my-kid',
        question: 'What is Track My Kid?',
        answer:
          'Track My Kid is a school bus child tracking system built around two connected mobile applications: a Parent App and a Driver & Attendant App. Together they bring journey information into one organised platform instead of spreading it across calls, messages and paper lists.',
      },
      {
        id: 'has-launched-yet',
        question: 'Has Track My Kid launched yet?',
        answer:
          'Not yet. Track My Kid is currently in development. This website introduces the product and its two mobile applications, and the waitlist is the way to hear about launch news as it becomes available.',
      },
    ],
  },
  {
    category: 'PARENT APP',
    items: [
      {
        id: 'how-parent-app-works',
        question: 'How does the Parent App work?',
        answer:
          'A parent registers and signs in to an account linked to their own children. During an active journey, the app displays available journey progress and any boarding or drop-off updates recorded by the vehicle team. Past journeys are available in journey history.',
      },
      {
        id: 'can-follow-bus',
        question: 'Can I follow the school bus journey?',
        answer:
          'Yes. While a journey is active, the Parent App shows the journey state and the location information shared by the vehicle, along with the expected arrival information available for that route.',
      },
    ],
  },
  {
    category: 'DRIVER & ATTENDANT APP',
    items: [
      {
        id: 'how-driver-app-works',
        question: 'How does the Driver & Attendant App work?',
        answer:
          'Drivers and attendants sign in to see their assigned bus and route, the student list for that journey, and the actions needed to confirm boarding and drop-off. The app also supports location sharing during the journey and raising an emergency alert.',
      },
      {
        id: 'same-app-for-both',
        question: 'Do drivers and attendants use the same app?',
        answer:
          'They use the same application with the journey tools each role needs. Attendants typically handle student confirmation while the driver focuses on the route.',
      },
    ],
  },
];

const allFaqIds = faqGroups.flatMap((g) => g.items.map((item) => item.id));

export function FaqSection() {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const allExpanded = openIds.length === allFaqIds.length;

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    setOpenIds(allExpanded ? [] : allFaqIds);
  };

  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Intro Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E2] px-3.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
              Questions
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#081F36] sm:text-4xl lg:text-[40px]">
            Answers before
            <br />
            you join the
            <br />
            waitlist.
          </h2>

          <p className="mt-4 text-[14.5px] leading-[1.7] text-slate-600">
            A few of the most common questions about the platform, its two
            applications, and the upcoming launch.
          </p>

          <div className="mt-7">
            <button
              type="button"
              onClick={handleToggleAll}
              className="btn-pop group inline-flex items-center gap-2 rounded-full border border-[#F2DFB6] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#0F2942] shadow-2xs hover:border-[#D99B26] hover:bg-[#FFFDF8] hover:shadow-sm"
            >
              <span>{allExpanded ? 'Collapse all FAQs' : 'Browse all FAQs'}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.div>

        {/* Right Grouped Accordions Column */}
        <div className="space-y-8 lg:col-span-8">
          {faqGroups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: groupIndex * 0.08 }}
            >
              {/* Category Header */}
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C5B00]">
                  {group.category}
                </span>
              </div>

              {/* Questions Card */}
              <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs">
                {group.items.map((item) => {
                  const isOpen = openIds.includes(item.id);
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-6 py-[18px] text-left transition-colors hover:bg-slate-50/75"
                      >
                        <span className="text-[15px] font-bold text-[#081F36]">
                          {item.question}
                        </span>

                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isOpen
                              ? 'bg-[#0F2942] text-white'
                              : 'bg-[#FCF5E1] text-[#8C5B00]'
                          }`}
                        >
                          <Plus
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isOpen ? 'rotate-45' : 'rotate-0'
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-5 pt-0 text-[14px] leading-[1.68] text-slate-600">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
