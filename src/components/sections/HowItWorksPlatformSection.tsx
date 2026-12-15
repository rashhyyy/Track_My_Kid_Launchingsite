import { motion } from 'motion/react';
import {
  ArrowLeftRight,
  Compass,
  Database,
  Link2,
  RefreshCw,
  Shield,
  Smartphone,
} from 'lucide-react';

const sharedPillars = [
  {
    title: 'Accounts and roles',
    description:
      'One account per person, tied to a role. The role decides which application that person signs in to and what they can see.',
    icon: Shield,
  },
  {
    title: 'A shared journey record',
    description:
      'Students, routes and journeys live in one backend instead of inside a single app, so both applications read the same record.',
    icon: Database,
  },
  {
    title: 'Consistent updates',
    description:
      'When an attendant confirms a boarding, that confirmation is written once and appears to the parent from the same source.',
    icon: RefreshCw,
  },
];

const architectureNodes = [
  {
    id: 'parent',
    title: 'Parent App',
    subtitle: 'Follows journey progress and updates',
    icon: Smartphone,
  },
  {
    id: 'platform',
    title: 'Track My Kid Platform',
    subtitle: 'Connects accounts, journeys and updates',
    icon: Link2,
  },
  {
    id: 'driver',
    title: 'Driver & Attendant App',
    subtitle: 'Runs the journey and confirms students',
    icon: Compass,
  },
];

export function HowItWorksPlatformSection() {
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
              Behind The Applications
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            Two front doors, one platform.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
            The applications look different because the jobs are different.
            The information underneath is shared.
          </p>
        </motion.div>

        {/* Top 3 Shared Architecture Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {sharedPillars.map((card, index) => {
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
                    delay: index * 0.08,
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

        {/* Bottom Architecture Connection Diagram Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
          className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-7"
        >
          <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-slate-400">
            How Journey Updates Connect The Two Apps
          </p>

          <div className="mt-4 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-4">
            {architectureNodes.map((node, index) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.id}
                  className="contents"
                >
                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                    className="flex flex-1 items-center gap-3.5 rounded-xl border border-slate-200/75 bg-[#FDFBF5] px-4 py-3.5 transition-colors hover:border-[#E8C574]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2942] text-white shadow-2xs">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-extrabold leading-tight text-[#081F36]">
                        {node.title}
                      </p>
                      <p className="mt-0.5 text-[12px] leading-snug text-slate-500">
                        {node.subtitle}
                      </p>
                    </div>
                  </motion.div>

                  {index < architectureNodes.length - 1 && (
                    <motion.div
                      animate={{ x: [-2, 2, -2] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: index * 0.4,
                      }}
                      className="flex items-center justify-center py-0.5 text-[#D99B26] lg:py-0"
                    >
                      <ArrowLeftRight className="h-4 w-4 rotate-90 lg:rotate-0" />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
