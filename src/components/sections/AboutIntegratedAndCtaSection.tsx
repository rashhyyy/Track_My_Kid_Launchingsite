import { motion } from 'motion/react';
import { ArrowRight, Compass, GraduationCap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AboutIntegratedAndCtaProps {
  onOpenWaitlist: () => void;
}

const applicationCards = [
  {
    title: 'Parent Mobile App',
    description:
      "A mobile application that helps parents stay informed about their children's school transportation journeys.",
    to: '/parent-app',
    icon: Users,
    featured: true,
  },
  {
    title: 'Driver & Attendant Mobile App',
    description:
      'A mobile application that helps drivers and attendants manage assigned journeys, access student information, and confirm boarding and drop-off activities.',
    to: '/driver-app',
    icon: Compass,
    featured: false,
  },
];

export function AboutIntegratedAndCtaSection({
  onOpenWaitlist,
}: AboutIntegratedAndCtaProps) {
  return (
    <>
      {/* Our Integrated Approach + About This Project */}
      <section className="bg-white py-20 sm:py-24">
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
                Our Integrated Approach
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
              Two applications, one shared
              <br />
              foundation.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
              Rather than one overloaded interface, the platform gives parents
              and vehicle staff a focused application and keeps the journey
              information between them consistent.
            </p>
          </motion.div>

          {/* Dual Application Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {applicationCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    opacity: {
                      duration: 0.45,
                      delay: index * 0.08,
                      ease: 'easeOut',
                    },
                    y: { type: 'spring', stiffness: 320, damping: 22 },
                    scale: { type: 'spring', stiffness: 320, damping: 22 },
                  }}
                  className={`group flex flex-col justify-between rounded-2xl border bg-white p-7 shadow-2xs transition-[border-color,box-shadow] duration-200 hover:border-[#E5B84B] hover:shadow-[0_18px_36px_-12px_rgba(15,41,66,0.12)] sm:p-8 ${
                    card.featured
                      ? 'border-[#F2DFB6]'
                      : 'border-slate-200/80'
                  }`}
                >
                  <div>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-200 ${
                        card.featured
                          ? 'bg-[#0F2942] text-white'
                          : 'bg-[#FFF4D6] text-[#B87B0A] group-hover:bg-[#0F2942] group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-5 text-[18px] font-extrabold tracking-tight text-[#081F36]">
                      {card.title}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-[1.65] text-slate-600">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <Link
                      to={card.to}
                      className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#9E6600] transition hover:text-[#7A4D00]"
                    >
                      <span>View application</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* About This Project Note Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
            className="mt-10 flex items-start gap-4 rounded-2xl border border-[#EFE5CC] bg-[#FDFBF5] p-6 shadow-2xs sm:p-7"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/75 bg-white text-[#0F2942] shadow-2xs">
              <GraduationCap className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-[15.5px] font-extrabold tracking-tight text-[#081F36]">
                About this project
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.65] text-slate-600">
                This website presents a university group software engineering
                project. It is a product concept and a working design study, not
                an operating company. No customer numbers, school partnerships,
                founders or testimonials are shown because none would be true.
                Contact details on this site are placeholders.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom About Us CTA Banner */}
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
                  Follow the project as it
                  <br className="hidden sm:inline" /> develops.
                </h2>

                <p className="mt-3.5 text-[15px] leading-[1.65] text-slate-300">
                  Read the detailed application pages or get in touch with the
                  team behind the platform.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  to="/parent-app"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#E2A322] px-6 py-3.5 text-[13.5px] font-bold text-[#081F36] shadow-md transition hover:bg-[#EDA927] active:scale-[0.98]"
                >
                  <span>Explore the Apps</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                <button
                  type="button"
                  onClick={onOpenWaitlist}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-[13.5px] font-semibold text-white transition hover:border-white/35 hover:bg-white/10 active:scale-[0.98]"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
