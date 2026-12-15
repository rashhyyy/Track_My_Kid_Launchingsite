import { motion } from 'motion/react';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface DriverHeroSectionProps {
  onOpenWaitlist: () => void;
}

const driverHeroPills = [
  'Assigned journeys',
  'Student confirmation',
  'Location sharing',
];

export function DriverHeroSection({ onOpenWaitlist }: DriverHeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#0A213A] bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:44px_44px] pb-10 pt-5 text-white sm:min-h-[432px] sm:pb-12 sm:pt-6">
      {/* Subtle Top-Right Warm Amber Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#D99B26]/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[12.5px] font-medium text-slate-400"
        >
          <Link to="/" className="transition hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
          <span className="font-semibold text-white">
            Driver &amp; Attendant App
          </span>
        </nav>

        {/* Main Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mt-5 max-w-3xl"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200">
              Driver &amp; Attendant App
            </span>
          </div>

          {/* Headline */}
          <h1 className="mt-3.5 text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[46px]">
            Journey tools for the people on the bus.
          </h1>

          {/* Subtitle */}
          <p className="mt-3.5 max-w-2xl text-[15.5px] leading-[1.6] text-slate-300">
            A mobile application designed to support drivers and attendants in
            managing assigned journeys and student transportation activities.
          </p>

          {/* CTA & Coming Soon Badge */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenWaitlist}
              className="group inline-flex items-center gap-2 rounded-full bg-[#E2A322] px-6 py-3 text-[13.5px] font-bold text-[#081F36] shadow-md transition hover:bg-[#EDA927] active:scale-[0.98]"
            >
              <span>Join the Waitlist</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
              <span>Coming Soon</span>
            </span>
          </div>

          {/* Bottom 3 Feature Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {driverHeroPills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[12px] font-medium text-slate-200"
              >
                <Check
                  className="h-3.5 w-3.5 text-[#E2A322]"
                  strokeWidth={2.5}
                />
                <span>{pill}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
