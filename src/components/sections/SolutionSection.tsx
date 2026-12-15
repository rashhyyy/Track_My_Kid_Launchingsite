import { motion } from 'motion/react';
import { ArrowLeftRight, Compass, Link2, Users } from 'lucide-react';

export function SolutionSection() {
  return (
    <section id="our-solution" className="bg-white py-20 sm:py-24">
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
              Our Solution
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            Bringing Parents and
            <br />
            Transportation Teams Together.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
            Instead of separate tools for each group, Track My Kid links them
            through one shared platform. The vehicle team records the journey;
            the parent follows it.
          </p>
        </motion.div>

        {/* Connected Two-App Flow */}
        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-4">
          {/* Left Card: Parent Mobile App */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ y: -6, scale: 1.015 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              opacity: { duration: 0.45, ease: 'easeOut' },
              x: { duration: 0.45, ease: 'easeOut' },
              y: { type: 'spring', stiffness: 320, damping: 22 },
              scale: { type: 'spring', stiffness: 320, damping: 22 },
            }}
            className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-[#E5B84B] hover:shadow-[0_18px_36px_-12px_rgba(15,41,66,0.12)] sm:p-8"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#B87B0A] transition-transform duration-300 group-hover:scale-110">
              <Users className="h-5 w-5" />
            </div>

            <h3 className="mt-5 text-[18px] font-extrabold tracking-tight text-[#081F36]">
              Parent Mobile App
            </h3>

            <p className="mt-2.5 text-[14px] leading-[1.65] text-slate-600">
              Follows the journey, receives the confirmations recorded for their
              child, and keeps a history of past journeys.
            </p>
          </motion.div>

          {/* Center Vertical Dotted Connector + SHARED Pill */}
          <div className="relative flex items-center justify-center py-2 md:px-4">
            <div
              aria-hidden="true"
              className="hidden h-full border-l border-dashed border-[#DFC98E] md:block"
            />
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-[#F2DFB6] bg-[#FFF4D6] px-4 py-1.5 shadow-2xs md:absolute"
            >
              <Link2 className="h-3.5 w-3.5 text-[#9E6600]" />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
                Shared
              </span>
            </motion.div>
          </div>

          {/* Right Card: Driver & Attendant Mobile App */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ y: -6, scale: 1.015 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              opacity: { duration: 0.45, ease: 'easeOut' },
              x: { duration: 0.45, ease: 'easeOut' },
              y: { type: 'spring', stiffness: 320, damping: 22 },
              scale: { type: 'spring', stiffness: 320, damping: 22 },
            }}
            className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-[#93C5FD] hover:shadow-[0_18px_36px_-12px_rgba(15,41,66,0.12)] sm:p-8"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF3FF] text-[#1E40AF] transition-transform duration-300 group-hover:scale-110">
              <Compass className="h-5 w-5" />
            </div>

            <h3 className="mt-5 text-[18px] font-extrabold tracking-tight text-[#081F36]">
              Driver &amp; Attendant Mobile App
            </h3>

            <p className="mt-2.5 text-[14px] leading-[1.65] text-slate-600">
              Runs the journey, confirms each student at boarding and drop-off,
              and shares the location information the platform uses.
            </p>
          </motion.div>
        </div>

        {/* Bottom Navy Shared Journey Record Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mt-8 flex flex-col justify-between gap-6 rounded-2xl bg-[#0B233D] bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:36px_36px] p-6 text-white shadow-lg sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-slate-200">
              <Link2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-[18px] font-bold tracking-tight text-white">
                One shared journey record
              </h3>
              <p className="mt-1.5 max-w-2xl text-[13.5px] leading-[1.65] text-slate-300">
                Accounts and journeys live on a shared platform rather than
                inside a single app. A confirmation written once by the vehicle
                team appears to the parent from the same source — described
                consistently instead of being re-entered elsewhere.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 pl-15 lg:pl-6">
            <ArrowLeftRight className="h-4 w-4 text-[#E5A01D]" />
            <span className="text-[12.5px] font-semibold text-slate-200">
              Two apps · one source of truth
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
