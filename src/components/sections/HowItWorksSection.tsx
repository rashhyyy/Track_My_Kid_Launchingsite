import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  ClipboardList,
  PlayCircle,
  Smartphone,
} from 'lucide-react';

const journeySteps = [
  {
    step: 'STEP 01',
    title: 'Journey details are organised',
    description:
      'The bus, route, driver, attendant and student list for the journey are set up before the school day begins.',
    icon: ClipboardList,
  },
  {
    step: 'STEP 02',
    title: 'The vehicle team signs in',
    description:
      'Drivers and attendants open the Driver App to view the assigned bus, route and students for that journey.',
    icon: Smartphone,
  },
  {
    step: 'STEP 03',
    title: 'The journey begins',
    description:
      'The driver starts the journey, and location information begins to be shared with the platform.',
    icon: PlayCircle,
  },
  {
    step: 'STEP 04',
    title: 'Parents follow along',
    description:
      'Parents open the Parent App to see available journey information and receive the updates recorded for their child.',
    icon: Bell,
  },
  {
    step: 'STEP 05',
    title: 'Boarding and drop-off recorded',
    description:
      'Students are confirmed as they board and again at drop-off, so the journey record is complete at both ends.',
    icon: CheckCircle2,
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState<number>(0);

  // Automatically pass highlight one by one through Steps 01 -> 05
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % journeySteps.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  const progressPercent = (activeStep / (journeySteps.length - 1)) * 100;

  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E2] px-3.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
                How It Works
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
              Simple, Connected, and Easy to
              <br className="hidden sm:inline" /> Follow.
            </h2>

            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-slate-600">
              Five stages keep the same journey in sync — from the details being
              organised to the parent following it home.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="shrink-0"
          >
            <a
              href="#why-track-my-kid"
              className="btn-pop group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-[13.5px] font-semibold text-[#0F2942] shadow-2xs hover:border-slate-300 hover:bg-slate-50 hover:shadow-sm"
            >
              <span>Full walkthrough</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>

        {/* 5-Stage Connected Steps */}
        <div className="relative mt-14 grid gap-9 md:grid-cols-5 md:gap-6">
          {/* Desktop Horizontal Track + Animated Gold Progress Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-[calc(20%-43px)] top-6 hidden md:block"
          >
            <div className="w-full border-t border-dashed border-[#DFC98E]" />
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              className="relative -mt-[2px] h-[2px] rounded-full bg-gradient-to-r from-[#0D253E] via-[#D99B26] to-[#E5A01D]"
            >
              <span className="absolute -right-1 -top-[3px] h-2 w-2 rounded-full bg-[#E5A01D] shadow-[0_0_8px_rgba(229,160,29,0.8)]" />
            </motion.div>
          </div>

          {journeySteps.map((item, index) => {
            const Icon = item.icon;
            const isActive = index === activeStep;
            const isPassed = index < activeStep;

            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: 'easeOut',
                }}
                onClick={() => setActiveStep(index)}
                onMouseEnter={() => setActiveStep(index)}
                className="group relative cursor-pointer"
              >
                {/* Step Icon Badge with Sequential Active Pop */}
                <div className="relative inline-flex">
                  {isActive && (
                    <motion.span
                      animate={{ scale: [1, 1.32, 1], opacity: [0.55, 0.15, 0.55] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="pointer-events-none absolute inset-0 rounded-full bg-[#E5A01D]/35"
                    />
                  )}

                  <motion.div
                    animate={{
                      scale: isActive ? 1.15 : 1,
                    }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full shadow-md ring-4 transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#D99B26] text-white ring-[#FCEFC7]'
                        : isPassed
                          ? 'bg-[#0D253E] text-[#F5B731] ring-[#FFF4D6]'
                          : 'bg-[#0D253E] text-white ring-white group-hover:bg-[#173A5C]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>
                </div>

                {/* Step Content Lift when Active */}
                <motion.div
                  animate={{ y: isActive ? -3 : 0 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                >
                  <p
                    className={`mt-5 text-[10.5px] font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${
                      isActive ? 'text-[#C88A16]' : 'text-[#A36A00]'
                    }`}
                  >
                    {item.step}
                  </p>

                  <h3
                    className={`mt-2 text-[15.5px] font-extrabold leading-snug tracking-tight transition-colors duration-300 ${
                      isActive ? 'text-[#0F2942]' : 'text-[#081F36]'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-[1.65] text-slate-600">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
