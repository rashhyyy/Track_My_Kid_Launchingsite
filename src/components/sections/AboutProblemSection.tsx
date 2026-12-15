import { motion } from 'motion/react';
import { ClipboardList, EyeOff, HelpCircle, PhoneOff } from 'lucide-react';

const problemCards = [
  {
    title: 'Limited journey visibility',
    description:
      'Parents often have no structured way to know whether a bus has departed, reached school, or is on the way home.',
    icon: EyeOff,
  },
  {
    title: 'Communication gaps',
    description:
      'Updates depend on phone calls and messages, which are easy to miss and difficult to keep consistent across families.',
    icon: PhoneOff,
  },
  {
    title: 'Uncertainty at the kerb',
    description:
      'Boarding and drop-off happen quickly, and without a record it is hard to confirm who travelled and when.',
    icon: HelpCircle,
  },
  {
    title: 'Manual coordination',
    description:
      'Student lists, routes and confirmations are handled on paper, which is slow to update and easy to lose.',
    icon: ClipboardList,
  },
];

export function AboutProblemSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E2] px-3.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
              The Problem
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#081F36] sm:text-4xl lg:text-[40px]">
            School transportation is routine — following it shouldn&apos;t be
            difficult.
          </h2>

          <p className="mt-5 text-[15.5px] leading-[1.7] text-slate-600">
            Parents, drivers and attendants all care about the same journey, but
            they rarely share the same information. The result is guesswork on
            one side and manual load on the other.
          </p>
        </motion.div>

        {/* Right 2x2 Problem Cards Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {problemCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, scale: 1.015 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  opacity: {
                    duration: 0.4,
                    delay: index * 0.06,
                    ease: 'easeOut',
                  },
                  y: { type: 'spring', stiffness: 320, damping: 22 },
                  scale: { type: 'spring', stiffness: 320, damping: 22 },
                }}
                className="group rounded-2xl border border-[#EFE5CC] bg-[#FDFBF5] p-6 shadow-2xs transition-[border-color,box-shadow] duration-200 hover:border-[#E5B84B] hover:shadow-[0_16px_32px_-12px_rgba(15,41,66,0.12)]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/75 bg-white text-[#0F2942] shadow-2xs transition-colors duration-200 group-hover:bg-[#FFF4D6] group-hover:text-[#9E6600]">
                  <Icon className="h-4 w-4" />
                </div>

                <h3 className="mt-4 text-[15.5px] font-extrabold tracking-tight text-[#081F36]">
                  {card.title}
                </h3>

                <p className="mt-1.5 text-[13px] leading-[1.62] text-slate-600">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
