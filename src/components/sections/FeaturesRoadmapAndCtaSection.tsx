import { motion } from 'motion/react';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const futureFeatures = [
  {
    title: 'In-app messaging',
    description:
      'Direct parent-to-driver messaging is a proposed future capability.',
  },
  {
    title: 'Multi-language interface',
    description: 'Additional interface languages are under consideration.',
  },
  {
    title: 'Offline journey mode',
    description:
      'Recording confirmations without a live connection is being explored.',
  },
];

export function FeaturesRoadmapAndCtaSection() {
  return (
    <>
      {/* Proposed Future Features Band */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="rounded-2xl border border-[#EFE5CC] bg-[#FDFBF5] p-6 shadow-2xs sm:p-8"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-600 shadow-2xs">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-[16px] font-extrabold tracking-tight text-[#081F36]">
                  Proposed future features
                </h3>
                <p className="mt-1 text-[13.5px] text-slate-500">
                  These are under consideration and are not part of the current
                  design. They are listed so the roadmap is clear rather than
                  implied.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {futureFeatures.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    opacity: {
                      duration: 0.35,
                      delay: index * 0.06,
                      ease: 'easeOut',
                    },
                    y: { type: 'spring', stiffness: 320, damping: 24 },
                  }}
                  className="rounded-xl border border-slate-200/75 bg-white p-5 shadow-2xs transition-colors hover:border-[#E8C574]"
                >
                  <h4 className="text-[14.5px] font-extrabold tracking-tight text-[#081F36]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-slate-600">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom Features CTA Banner */}
      <section className="bg-[#FCF7EA] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-[28px] bg-[#0A213A] bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:36px_36px] px-7 py-10 text-white shadow-xl sm:px-12 sm:py-12"
          >
            {/* Subtle Top-Right Warm Amber Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[#D99B26]/20 blur-3xl"
            />

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-200">
                    Coming Soon
                  </span>
                </div>

                <h2 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-white sm:text-4xl">
                  Want the detail behind the
                  <br className="hidden sm:inline" /> features?
                </h2>

                <p className="mt-3.5 text-[15px] leading-[1.65] text-slate-300">
                  Each application page covers capabilities, workflow and the
                  screens involved.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  to="/parent-app"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#E2A322] px-6 py-3.5 text-[13.5px] font-bold text-[#081F36] shadow-md transition hover:bg-[#EDA927] active:scale-[0.98]"
                >
                  <span>Explore Parent App</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  to="/driver-app"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-[13.5px] font-semibold text-white transition hover:border-white/35 hover:bg-white/10 active:scale-[0.98]"
                >
                  Explore Driver App
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
