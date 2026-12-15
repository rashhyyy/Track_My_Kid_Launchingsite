import { motion } from 'motion/react';
import {
  ArrowRight,
  BusFront,
  Clock,
  Compass,
  PlayCircle,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { PhoneShowcase } from './PhoneShowcase';

interface HeroSectionProps {
  onOpenWaitlist: () => void;
}

const trustBadges = [
  { icon: Smartphone, label: 'Parent App' },
  { icon: Compass, label: 'Driver & Attendant App' },
  { icon: Clock, label: 'Launching soon' },
];

export function HeroSection({ onOpenWaitlist }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#FFFDF7] to-[#FDF3D7]/80"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-14">
        {/* Left Column: Copy & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="space-y-6 lg:col-span-6"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F2DFB6] bg-[#FFF8E8] px-3.5 py-1.5 shadow-xs">
            <BusFront className="h-3.5 w-3.5 text-[#C88A16]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#8C5B00]">
              Introducing Track My Kid
            </span>
          </div>

          {/* Display Headline */}
          <h1 className="text-[42px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0F2942] sm:text-[52px] lg:text-[58px]">
            Peace of Mind
            <span className="block text-[#9E6600]">for Every School</span>
            <span className="block text-[#9E6600]">Journey.</span>
          </h1>

          {/* Supporting Description */}
          <p className="max-w-[500px] text-[15.5px] leading-[1.68] text-slate-600 sm:text-[16px]">
            Stay connected to your child&apos;s school bus journey with a{' '}
            <strong className="font-semibold text-[#0F2942]">
              smarter transportation experience
            </strong>{' '}
            designed for parents, drivers, and attendants. Track My Kid brings
            everyone onto the same page — with{' '}
            <strong className="font-semibold text-[#0F2942]">
              two connected mobile apps
            </strong>{' '}
            and a shared journey record.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={onOpenWaitlist}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0F2942] px-7 py-3.5 text-[14px] font-semibold text-white shadow-md transition hover:bg-[#173A5C] active:scale-[0.98]"
            >
              <span>Join the Waitlist</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-white px-6 py-3.5 text-[14px] font-semibold text-[#0F2942] shadow-sm transition hover:border-slate-300 hover:bg-slate-50/80 active:scale-[0.98]"
            >
              <PlayCircle className="h-4 w-4 text-[#C88A16]" />
              <span>Discover How It Works</span>
            </a>
          </div>

          {/* Launch Notice */}
          <p className="flex items-center gap-2 text-[13px] font-medium text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-[#D99B26]" />
            <span>Be among the first to know when we launch.</span>
          </p>

          {/* Bottom Divider & Trust Items */}
          <div className="border-t border-slate-200/80 pt-6">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              {trustBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.label}
                    className="flex items-center gap-2 text-[13px] font-medium text-slate-500"
                  >
                    <Icon className="h-4 w-4 text-slate-400" />
                    <span>{badge.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Dual Phone Mockup & Live Notifications */}
        <div className="lg:col-span-6">
          <PhoneShowcase />
        </div>
      </div>
    </section>
  );
}
