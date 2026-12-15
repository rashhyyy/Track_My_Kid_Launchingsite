import { motion } from 'motion/react';
import {
  Bell,
  CheckCircle2,
  History,
  Lock,
  MapPin,
  Smile,
} from 'lucide-react';

const capabilities = [
  {
    title: 'Parent account access',
    description:
      'A parent signs in to an account linked to their own children — not to a whole school or route.',
    icon: Lock,
  },
  {
    title: 'Child information',
    description:
      'The children associated with the account, with the grade and route details needed to identify them.',
    icon: Smile,
  },
  {
    title: 'Live bus tracking',
    description:
      'Follow the active journey through the location information shared by the vehicle.',
    icon: MapPin,
  },
  {
    title: 'Journey updates',
    description:
      'The current state of the journey, including departure and expected arrival information.',
    icon: Bell,
  },
  {
    title: 'Boarding & drop-off notifications',
    description:
      'Confirmation updates appear as they are recorded by the attendant on the vehicle.',
    icon: CheckCircle2,
  },
  {
    title: 'Journey history',
    description:
      'A record of completed journeys so a parent can look back at a route or a particular day.',
    icon: History,
  },
];

export function ParentCapabilitiesSection() {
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
              Capabilities
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            What the Parent App actually
            <br />
            does.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
            Every capability listed here is part of the current product design.
          </p>
        </motion.div>

        {/* 6 Capability Cards Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((card, index) => {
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
                    delay: index * 0.06,
                    ease: 'easeOut',
                  },
                  y: { type: 'spring', stiffness: 320, damping: 22 },
                  scale: { type: 'spring', stiffness: 320, damping: 22 },
                }}
                className="group rounded-2xl border border-slate-200/75 bg-white p-7 shadow-2xs transition-[border-color,box-shadow] duration-200 hover:border-[#E8C574] hover:shadow-[0_18px_36px_-12px_rgba(15,41,66,0.12)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#B87B0A] transition-colors duration-200 group-hover:bg-[#D99B16] group-hover:text-white">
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
      </div>
    </section>
  );
}
