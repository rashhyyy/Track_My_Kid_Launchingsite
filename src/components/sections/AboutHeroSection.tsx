import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutHeroSection() {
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
          <span className="font-semibold text-white">About Us</span>
        </nav>

        {/* Main Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mt-8 max-w-3xl sm:mt-10"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200">
              About Us
            </span>
          </div>

          {/* Headline */}
          <h1 className="mt-3.5 text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[46px]">
            A technology-driven approach to
            <br className="hidden sm:inline" /> school transportation.
          </h1>

          {/* Subtitle */}
          <p className="mt-3.5 max-w-2xl text-[15.5px] leading-[1.6] text-slate-300">
            Track My Kid began as a university software engineering project with
            a straightforward question: why is something as routine as a school
            bus journey still so hard to follow?
          </p>
        </motion.div>
      </div>
    </section>
  );
}
