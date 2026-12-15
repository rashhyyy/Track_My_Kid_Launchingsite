import { motion } from 'motion/react';
import {
  BusFront,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  History,
  Home,
  MapPin,
  Radio,
  Route,
  User,
  Users,
  Wifi,
} from 'lucide-react';

const familyHighlights = [
  'iOS & Android concept',
  'One account, multiple children',
  'No public data',
];

const timelineEvents = [
  {
    id: 'boarded',
    label: 'Boarded at 7:12',
    meta: 'Pickup',
    icon: Check,
    iconWrapperClass: 'bg-emerald-100 text-emerald-600',
  },
  {
    id: 'arriving',
    label: 'Arriving at school',
    meta: 'Expected',
    icon: Clock,
    iconWrapperClass: 'bg-amber-100 text-[#C88A16]',
  },
];

const phoneBottomTabs = [
  { label: 'Home', icon: Home, active: true },
  { label: 'Track', icon: MapPin, active: false },
  { label: 'History', icon: History, active: false },
  { label: 'Profile', icon: User, active: false },
];

export function ParentForFamiliesSection() {
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E2] px-3.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
              For Families
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            A calmer way to follow
            <br />
            the school run.
          </h2>

          <p className="mt-5 max-w-xl text-[15.5px] leading-[1.7] text-slate-600">
            Parents do not need a dashboard full of operational data. They need
            to know where the journey is, and what has already happened.
          </p>

          <p className="mt-4 max-w-xl text-[15.5px] leading-[1.7] text-slate-600">
            The Parent App focuses on one child at a time: the journey they are
            on, the confirmations recorded for that journey, and the journeys
            that came before. Operational detail stays with the vehicle team.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {familyHighlights.map((item) => (
              <span
                key={item}
                className="rounded-full bg-[#FCF5E3] px-3.5 py-1.5 text-[12px] font-medium text-[#5A6778]"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right Phone Mockup Column */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          className="flex justify-center lg:col-span-6 lg:justify-end"
        >
          <div className="relative mx-auto px-4 sm:px-8">
            {/* Phone Shell (same scale as Hero & App Showcase) */}
            <div className="relative h-[565px] w-[282px] overflow-hidden rounded-[44px] border-[8px] border-[#0D1829] bg-[#FCF8EC] shadow-phone sm:h-[590px] sm:w-[294px]">
              <div className="flex h-full flex-col bg-[#FCF8EC]">
                {/* Navy Header */}
                <div className="bg-[#0F2942] px-4 pb-4 pt-2.5 text-white">
                  <div className="mb-3 flex items-center justify-between text-[10.5px] font-semibold">
                    <span>7:38</span>
                    <div className="h-3.5 w-16 rounded-full bg-[#07101C]" />
                    <div className="flex items-center gap-1">
                      <Wifi className="h-3 w-3" />
                      <span className="inline-block h-2.5 w-4 rounded-[3px] border border-white/80 p-[1px]">
                        <span className="block h-full w-full rounded-[1px] bg-white" />
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8px] font-bold uppercase tracking-wider text-slate-300">
                        PARENT APP
                      </p>
                      <p className="mt-0.5 text-[14px] font-bold leading-tight">
                        Good morning, Nadeesha
                      </p>
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-blue-400/25 text-[10px] font-bold">
                      NP
                    </div>
                  </div>
                </div>

                {/* Inner Screen Content */}
                <div className="flex-1 space-y-2.5 px-3 py-3">
                  {/* Child Selector */}
                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-2xs">
                    <div className="flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FEF4D9] text-[#C88A16]">
                        <Users className="h-3 w-3" />
                      </div>
                      <p className="text-[10.5px] font-bold text-[#0F2942]">
                        Aarav Perera{' '}
                        <span className="font-medium text-slate-400">
                          · Grade 4
                        </span>
                      </p>
                    </div>
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                  </div>

                  {/* Mini Map */}
                  <div className="relative h-[168px] overflow-hidden rounded-2xl border border-slate-100 bg-[#FAF7EE]">
                    <div className="grid h-full grid-cols-4 grid-rows-3 gap-2 p-2">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <div
                          key={i}
                          className={`rounded ${
                            i === 2 || i === 8 ? 'bg-[#E5EDE2]' : 'bg-[#EFEAD9]'
                          }`}
                        />
                      ))}
                    </div>
                    <svg
                      viewBox="0 0 240 160"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      fill="none"
                    >
                      <path
                        d="M 60 120 L 60 56 L 196 56"
                        stroke="#D99B26"
                        strokeWidth="2.5"
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                      />
                      <circle cx="60" cy="120" r="3.5" fill="#64748B" />
                      <circle cx="60" cy="56" r="3.5" fill="#D99B26" />
                      <circle cx="196" cy="56" r="3.5" fill="#64748B" />
                    </svg>
                    <motion.div
                      animate={{ x: [0, 74, 0] }}
                      transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="absolute left-[54px] top-[44px] flex h-6 w-6 items-center justify-center rounded-full bg-[#E5A01D] text-white shadow-md ring-2 ring-white"
                    >
                      <BusFront className="h-3.5 w-3.5" />
                    </motion.div>
                    <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[8.5px] font-semibold text-[#0F2942] shadow-sm">
                      <Clock className="h-2.5 w-2.5 text-[#D99B26]" />
                      <span>12 min to school</span>
                    </div>
                    <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-lg bg-[#0F2942] px-2.5 py-1 text-[8.5px] font-bold text-white shadow-sm">
                      <Radio className="h-2.5 w-2.5 text-emerald-400" />
                      <span>Live</span>
                    </div>
                  </div>

                  {/* Journey Progress Card */}
                  <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        <span className="text-[10.5px] font-bold text-[#0F2942]">
                          On the way to school
                        </span>
                      </div>
                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[7.5px] font-bold tracking-wider text-emerald-700">
                        ON TIME
                      </span>
                    </div>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-3/4 rounded-full bg-[#E5A01D]" />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[8px] font-medium text-slate-400">
                      <span>Departed 7:12</span>
                      <span>Arrives 7:44</span>
                    </div>
                  </div>

                  {/* Timeline Confirmation Rows */}
                  {timelineEvents.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-2xs"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-full ${item.iconWrapperClass}`}
                          >
                            <Icon className="h-2.5 w-2.5" strokeWidth={2.8} />
                          </span>
                          <span className="text-[10px] font-semibold text-[#0F2942]">
                            {item.label}
                          </span>
                        </div>
                        <span className="text-[9px] text-slate-400">
                          {item.meta}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Navigation */}
                <div className="grid grid-cols-4 border-t border-slate-100 bg-white py-2">
                  {phoneBottomTabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <div
                        key={tab.label}
                        className={`flex flex-col items-center gap-0.5 ${
                          tab.active ? 'text-[#C88A16]' : 'text-slate-400'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span className="text-[8px] font-semibold">
                          {tab.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Top-Right Floating Status Card */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="absolute -right-2 top-11 z-20 sm:-right-4"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.4,
                }}
                className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-[0_14px_30px_-8px_rgba(15,41,66,0.16)]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FEF4D9] text-[#C88A16]">
                  <Route className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold leading-tight text-[#081F36]">
                    Journey live
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                    12 min to school
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Bottom-Left Floating Boarding Toast Card */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="absolute -left-2 bottom-16 z-20 sm:-left-6"
            >
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.6,
                }}
                className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-[0_14px_30px_-8px_rgba(15,41,66,0.16)]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold leading-tight text-[#081F36]">
                    Boarded at 7:12
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                    Aarav Perera · Pickup
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
