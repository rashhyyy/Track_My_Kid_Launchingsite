import { motion } from 'motion/react';
import { Crosshair, Eye, Layers } from 'lucide-react';

const guideCards = [
  {
    title: 'Our mission',
    description:
      'To give families and transportation teams a clearer, more organised view of the school journey through one connected platform.',
    icon: Crosshair,
  },
  {
    title: 'Our vision',
    description:
      'School transportation that feels transparent and coordinated for everyone involved — without depending on scattered calls and messages.',
    icon: Eye,
  },
  {
    title: 'Our approach',
    description:
      'Two focused mobile applications on a shared foundation, so each person gets the experience their role actually needs.',
    icon: Layers,
  },
];

const platformMetrics = [
  {
    value: '2',
    label: 'Mobile applications',
    caption: 'Parent and vehicle team',
  },
  {
    value: '1',
    label: 'Shared platform',
    caption: 'One consistent journey record',
  },
  {
    value: '5',
    label: 'Journey stages',
    caption: 'Departure through to arrival',
  },
  {
    value: '2',
    label: 'User roles',
    caption: 'Separate, controlled access',
  },
];

export function AboutGuidesSection() {
  return (
    <section className="bg-[#FCF7EA] py-20 sm:py-24">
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
              What Guides Us
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            Mission, vision and approach.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
            A small set of principles that shaped every screen in the platform.
          </p>
        </motion.div>

        {/* Top 3 Principles Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {guideCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, scale: 1.015 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  opacity: {
                    duration: 0.45,
                    delay: index * 0.07,
                    ease: 'easeOut',
                  },
                  y: { type: 'spring', stiffness: 320, damping: 22 },
                  scale: { type: 'spring', stiffness: 320, damping: 22 },
                }}
                className="group rounded-2xl border border-slate-200/75 bg-white p-7 shadow-2xs transition-[border-color,box-shadow] duration-200 hover:border-[#E8C574] hover:shadow-[0_18px_36px_-12px_rgba(15,41,66,0.12)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#B87B0A] transition-colors duration-200 group-hover:bg-[#D99B16] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-[16.5px] font-extrabold tracking-tight text-[#081F36]">
                  {card.title}
                </h3>

                <p className="mt-2 text-[13.5px] leading-[1.65] text-slate-600">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom 4 Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="mt-8 grid divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white shadow-2xs sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
        >
          {platformMetrics.map((metric) => (
            <div key={metric.label} className="px-6 py-7 text-center">
              <p className="text-3xl font-extrabold tracking-tight text-[#D99B16]">
                {metric.value}
              </p>
              <p className="mt-2 text-[14px] font-extrabold text-[#081F36]">
                {metric.label}
              </p>
              <p className="mt-1 text-[12px] text-slate-500">
                {metric.caption}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
