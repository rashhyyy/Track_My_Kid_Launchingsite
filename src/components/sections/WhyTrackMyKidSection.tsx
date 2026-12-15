import { motion } from 'motion/react';
import { Bell, Eye, Info, Link2 } from 'lucide-react';

const valueCards = [
  {
    number: '01',
    title: 'Better Visibility',
    description:
      'Help parents stay informed about relevant school transportation activities, from departure through to drop-off.',
    icon: Eye,
  },
  {
    number: '02',
    title: 'Improved Coordination',
    description:
      'Connect parents, drivers, and attendants through dedicated mobile experiences built around the same journey.',
    icon: Link2,
  },
  {
    number: '03',
    title: 'Convenient Updates',
    description:
      'Make important journey information easier to access, instead of relying on phone calls and scattered messages.',
    icon: Bell,
  },
];

export function WhyTrackMyKidSection() {
  return (
    <section
      id="why-track-my-kid"
      className="bg-gradient-to-b from-[#FCF8EE]/60 via-white to-white pt-16 pb-8 sm:pt-20 sm:pb-10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E2] px-3.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
              Why Track My Kid
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            A More Connected Approach to
            <br className="hidden sm:inline" /> School Transportation.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
            Two focused applications, built around the moments that actually
            matter during a school journey.
          </p>
        </motion.div>

        {/* 3 Value Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {valueCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, scale: 1.02 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  opacity: { duration: 0.45, delay: index * 0.1, ease: 'easeOut' },
                  y: { type: 'spring', stiffness: 320, damping: 22 },
                  scale: { type: 'spring', stiffness: 320, damping: 22 },
                }}
                className="group rounded-2xl border border-[#F2E6C8]/80 bg-[#FCF9F0] p-7 transition-[border-color,box-shadow] duration-200 hover:border-[#E5B84B] hover:shadow-[0_18px_36px_-12px_rgba(15,41,66,0.10)] sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#9E6600] shadow-2xs transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-2xl font-extrabold tracking-tight text-[#E5DEC9] transition-colors group-hover:text-[#D9C79E]">
                    {card.number}
                  </span>
                </div>

                <h3 className="mt-6 text-[18px] font-extrabold tracking-tight text-[#081F36]">
                  {card.title}
                </h3>

                <p className="mt-2.5 text-[14px] leading-[1.68] text-slate-600">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Footnote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-8 flex items-center justify-center gap-2 text-center text-[12.5px] text-slate-500"
        >
          <Info className="h-3.5 w-3.5 shrink-0 text-[#C88A16]" />
          <span>
            Track My Kid is designed to improve visibility and coordination. It
            supports the people responsible for each journey and does not
            replace supervision.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
