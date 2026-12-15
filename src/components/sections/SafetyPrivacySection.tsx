import { motion } from 'motion/react';
import {
  FileLock2,
  Fingerprint,
  Lock,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

const privacyCards = [
  {
    title: 'Controlled access',
    description:
      'Every application has a defined entry point. Parents and vehicle staff each sign in to the experience built for their role.',
    icon: Lock,
  },
  {
    title: 'Role-based experiences',
    description:
      'Each role sees only the information and actions relevant to that role, rather than one shared interface for everyone.',
    icon: UserCheck,
  },
  {
    title: 'Responsible data handling',
    description:
      'Student information is treated as sensitive. Records are limited to what the transportation workflow needs.',
    icon: FileLock2,
  },
  {
    title: 'Secure authentication',
    description:
      'Account access is protected by authentication, so journey and student information is not publicly reachable.',
    icon: Fingerprint,
  },
];

export function SafetyPrivacySection() {
  return (
    <section className="relative overflow-hidden bg-[#0A213A] bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:44px_44px] py-12 text-white sm:py-16">
      {/* Subtle Top-Left Warm Amber Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#D99B26]/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Concentric Security Orbit Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex items-center justify-center lg:col-span-5"
        >
          <div className="relative flex h-[260px] w-[260px] items-center justify-center sm:h-[290px] sm:w-[290px]">
            {/* Concentric Orbit Rings */}
            <div className="absolute h-[250px] w-[250px] rounded-full border border-white/10 sm:h-[280px] sm:w-[280px]" />
            <div className="absolute h-[190px] w-[190px] rounded-full border border-white/10 sm:h-[210px] sm:w-[210px]" />
            <div className="absolute h-[132px] w-[132px] rounded-full border border-[#D99B26]/20" />

            {/* Center Access Squircle */}
            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-[24px] border border-[#D99B26]/30 bg-gradient-to-br from-[#3C4A52]/95 to-[#253342]/95 shadow-[0_0_50px_rgba(217,155,38,0.22)]"
            >
              <ShieldCheck className="h-7 w-7 text-white" strokeWidth={2} />
              <span className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.22em] text-slate-300">
                Access
              </span>
            </motion.div>

            {/* Satellite 1: Top-Left Lock */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-slate-200 backdrop-blur-md"
            >
              <Lock className="h-4 w-4" />
            </motion.div>

            {/* Satellite 2: Right Fingerprint */}
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{
                duration: 4.5,
                delay: 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute right-2 top-20 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-slate-200 backdrop-blur-md"
            >
              <Fingerprint className="h-4 w-4" />
            </motion.div>

            {/* Satellite 3: Bottom-Left Role Icon */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 4.8,
                delay: 1.0,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute bottom-7 left-9 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-slate-200 backdrop-blur-md"
            >
              <UserCheck className="h-4 w-4" />
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Copy + 2x2 Security Cards */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-200">
                Safety &amp; Privacy
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-extrabold leading-[1.14] tracking-tight text-white sm:text-3xl lg:text-[36px]">
              Designed With Care. Built
              <br />
              With Responsibility.
            </h2>

            <p className="mt-3 max-w-2xl text-[14px] leading-[1.6] text-slate-300">
              Student information is sensitive by nature. Track My Kid separates
              what parents and vehicle staff can see, so each person works with
              only what their role requires.
            </p>
          </motion.div>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
            {privacyCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4, scale: 1.015 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    opacity: { duration: 0.45, delay: index * 0.08 },
                    y: { type: 'spring', stiffness: 320, damping: 22 },
                    scale: { type: 'spring', stiffness: 320, damping: 22 },
                  }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition-colors hover:border-[#D99B26]/40 hover:bg-white/[0.07] sm:p-5"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-slate-200">
                    <Icon className="h-4 w-4" />
                  </div>

                  <h3 className="mt-3 text-[15px] font-bold tracking-tight text-white">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 text-[12.5px] leading-[1.55] text-slate-300">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
