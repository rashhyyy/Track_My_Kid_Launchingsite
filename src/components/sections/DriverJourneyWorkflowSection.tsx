import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  FileBarChart2,
  LogIn,
  LogOut,
  PlayCircle,
  UserPlus,
} from 'lucide-react';

const workflowSteps = [
  {
    step: 'STEP 01',
    title: 'Sign in',
    description: 'The assignment for the day is already waiting.',
    icon: LogIn,
  },
  {
    step: 'STEP 02',
    title: 'Start journey',
    description: 'The journey becomes active and monitorable.',
    icon: PlayCircle,
  },
  {
    step: 'STEP 03',
    title: 'Confirm boarding',
    description: 'Students are ticked off at each stop.',
    icon: UserPlus,
  },
  {
    step: 'STEP 04',
    title: 'Confirm drop-off',
    description: 'The same list closes the journey.',
    icon: LogOut,
  },
  {
    step: 'STEP 05',
    title: 'Review summary',
    description: 'A completion record is kept for the route.',
    icon: FileBarChart2,
  },
];

export function DriverJourneyWorkflowSection() {
  const [activeStep, setActiveStep] = useState<number>(0);

  // Automatically pass highlight one by one through Steps 01 -> 05 (same as homepage HowItWorksSection)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % workflowSteps.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  const progressPercent = (activeStep / (workflowSteps.length - 1)) * 100;

  return (
    <section className="bg-[#FCF7EA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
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
              Journey Workflow
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            From sign-in to journey summary.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
            A short, repeatable sequence the vehicle team follows every school
            day.
          </p>
        </motion.div>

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

          {workflowSteps.map((item, index) => {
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
                      animate={{
                        scale: [1, 1.32, 1],
                        opacity: [0.55, 0.15, 0.55],
                      }}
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
                          : 'bg-[#0D253E] text-white ring-[#FCF7EA] group-hover:bg-[#173A5C]'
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
