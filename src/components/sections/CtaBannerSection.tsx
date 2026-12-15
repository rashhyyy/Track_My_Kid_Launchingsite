import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface CtaBannerSectionProps {
  onOpenWaitlist: () => void;
}

export function CtaBannerSection({ onOpenWaitlist }: CtaBannerSectionProps) {
  return (
    <section className="bg-[#FCF7EA] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl bg-[#0A213A] bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] px-7 py-10 text-white shadow-xl sm:px-12 sm:py-12"
        >
          {/* Right Warm Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#D99B26]/20 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-200">
                  Coming Soon
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl">
                Your Next School Journey
                <br />
                Could Be Smarter.
              </h2>

              <p className="mt-3 text-[14.5px] leading-relaxed text-slate-300">
                Be part of the Track My Kid journey. Join the waitlist and stay
                connected as we prepare to launch.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 lg:shrink-0">
              <button
                type="button"
                onClick={onOpenWaitlist}
                className="group inline-flex items-center gap-2 rounded-full bg-[#E2A322] px-6 py-3 text-[13.5px] font-bold text-[#081F36] shadow-md transition hover:bg-[#EDA927] active:scale-[0.98]"
              >
                <span>Join the Waitlist</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <a
                href="#parent-app"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-[13.5px] font-semibold text-white transition hover:bg-white/10 active:scale-[0.98]"
              >
                Explore the Apps
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
