import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  BusFront,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  History,
  Home,
  MapPin,
  Navigation,
  Radio,
  ShieldCheck,
  Smartphone,
  User,
  Users,
  Wifi,
} from 'lucide-react';

type AppTab = 'parent' | 'driver';
type JourneyPhase = 'during' | 'after';

const stateCards: Record<
  AppTab,
  Array<{
    phase: JourneyPhase;
    eyebrow: string;
    title: string;
    description: string;
  }>
> = {
  parent: [
    {
      phase: 'during',
      eyebrow: 'DURING A JOURNEY',
      title: 'Live journey view',
      description:
        'The active journey, its progress, and the confirmations already recorded for that child.',
    },
    {
      phase: 'after',
      eyebrow: 'AFTER A JOURNEY',
      title: 'Journey history',
      description:
        'Completed journeys with times and route, so a parent can look back at a day or a week.',
    },
  ],
  driver: [
    {
      phase: 'during',
      eyebrow: 'DURING A JOURNEY',
      title: 'Active route & boarding',
      description:
        'Live student check-in, next stop details, and GPS location sharing managed directly from the vehicle.',
    },
    {
      phase: 'after',
      eyebrow: 'AFTER A JOURNEY',
      title: 'Trip summary & clearance',
      description:
        'All student drop-offs verified with end-of-trip interior safety confirmation before closing the route.',
    },
  ],
};

const parentHistoryItems = [
  {
    date: 'Mon 08 Dec',
    route: 'Route 04 · Morning',
    time: '7:12 – 7:44',
  },
  {
    date: 'Fri 05 Dec',
    route: 'Route 04 · Afternoon',
    time: '1:35 – 2:02',
  },
  {
    date: 'Thu 04 Dec',
    route: 'Route 04 · Morning',
    time: '7:14 – 7:47',
  },
  {
    date: 'Wed 03 Dec',
    route: 'Route 04 · Afternoon',
    time: '1:33 – 2:01',
  },
];

const weekBars = [
  { day: 'Mon', height: 'h-6' },
  { day: 'Tue', height: 'h-4' },
  { day: 'Wed', height: 'h-7' },
  { day: 'Thu', height: 'h-5' },
  { day: 'Fri', height: 'h-8' },
];

export function AppShowcaseSection() {
  const [activeApp, setActiveApp] = useState<AppTab>('parent');
  const [activePhase, setActivePhase] = useState<JourneyPhase>('during');

  const handleSelectApp = (tab: AppTab) => {
    setActiveApp(tab);
    setActivePhase('during');
  };

  return (
    <section className="bg-white pt-8 pb-16 sm:pt-10 sm:pb-20">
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
              App Showcase
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            Explore the Track My Kid
            <br />
            Experience.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
            Switch between the two applications to see the states each one is
            designed around.
          </p>

          {/* Two-App Switcher Pill */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#F2E6C8] bg-[#FCF7E8] p-1.5 shadow-2xs">
            <button
              type="button"
              onClick={() => handleSelectApp('parent')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-all ${
                activeApp === 'parent'
                  ? 'bg-[#0F2942] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0F2942]'
              }`}
            >
              <Users className="h-4 w-4" />
              <span>Parent App</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectApp('driver')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-all ${
                activeApp === 'driver'
                  ? 'bg-[#0F2942] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0F2942]'
              }`}
            >
              <Compass className="h-4 w-4" />
              <span>Driver &amp; Attendant App</span>
            </button>
          </div>
        </motion.div>

        {/* Interactive Phone + State Selector Grid */}
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Phone Mockup (Same Hero Frame Size: 282x565 / 294x590) */}
          <div className="flex flex-col items-center lg:col-span-6">
            <div className="relative h-[565px] w-[282px] overflow-hidden rounded-[44px] border-[8px] border-[#0D1829] bg-[#FCF8EC] shadow-phone sm:h-[590px] sm:w-[294px]">
              <AnimatePresence mode="wait">
                {activeApp === 'parent' && activePhase === 'during' && (
                  <motion.div
                    key="parent-during"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-full flex-col bg-[#FCF8EC]"
                  >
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

                    {/* Content */}
                    <div className="flex-1 space-y-2.5 px-3 py-3">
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

                      {/* Mini Route Map */}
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

                      {/* Progress Card */}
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

                      <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-2xs">
                        <div className="flex items-center gap-2">
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                          </span>
                          <span className="text-[10px] font-semibold text-[#0F2942]">
                            Boarded at 7:12
                          </span>
                        </div>
                        <span className="text-[9px] text-slate-400">Pickup</span>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-2xs">
                        <div className="flex items-center gap-2">
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-100 text-[#C88A16]">
                            <Clock className="h-2.5 w-2.5" />
                          </span>
                          <span className="text-[10px] font-semibold text-[#0F2942]">
                            Arriving at school
                          </span>
                        </div>
                        <span className="text-[9px] text-slate-400">Expected</span>
                      </div>
                    </div>

                    {/* Bottom Nav */}
                    <ParentPhoneBottomNav activeTab="Home" />
                  </motion.div>
                )}

                {activeApp === 'parent' && activePhase === 'after' && (
                  <motion.div
                    key="parent-after"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-full flex-col bg-[#FCF8EC]"
                  >
                    {/* Light Top Header */}
                    <div className="border-b border-slate-100 bg-white px-4 pb-3 pt-2.5">
                      <div className="mb-2.5 flex items-center justify-between text-[10.5px] font-semibold text-[#0F2942]">
                        <span>8:02</span>
                        <div className="h-3.5 w-16 rounded-full bg-[#07101C]" />
                        <div className="flex items-center gap-1">
                          <Wifi className="h-3 w-3" />
                          <span className="inline-block h-2.5 w-4 rounded-[3px] border border-[#0F2942] p-[1px]">
                            <span className="block h-full w-full rounded-[1px] bg-[#0F2942]" />
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <ChevronLeft className="h-4 w-4 text-slate-600" />
                        <span className="text-[13.5px] font-bold text-[#0F2942]">
                          Journey history
                        </span>
                      </div>
                    </div>

                    {/* History Content */}
                    <div className="flex-1 space-y-2.5 overflow-hidden px-3 py-3">
                      {/* Weekly Navy Summary Card */}
                      <div className="rounded-2xl bg-[#0F2942] p-3.5 text-white shadow-sm">
                        <p className="text-[8px] font-bold uppercase tracking-wider text-slate-300">
                          THIS WEEK
                        </p>
                        <div className="mt-1 flex items-baseline justify-between">
                          <span className="text-2xl font-extrabold">9</span>
                          <span className="text-[9px] text-slate-300">
                            journeys completed
                          </span>
                        </div>
                        <div className="mt-2.5 grid grid-cols-5 items-end gap-2">
                          {weekBars.map((bar) => (
                            <div key={bar.day} className="text-center">
                              <div
                                className={`mx-auto w-full rounded bg-white/25 ${bar.height}`}
                              />
                              <span className="mt-1 block text-[7.5px] text-slate-300">
                                {bar.day}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Recent Journeys Header */}
                      <div className="flex items-center justify-between px-0.5 pt-0.5">
                        <span className="text-[10.5px] font-bold text-[#0F2942]">
                          Recent journeys
                        </span>
                        <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[8.5px] font-semibold text-slate-600">
                          Aarav · Grade 4
                        </span>
                      </div>

                      {/* History List Cards */}
                      <div className="space-y-2">
                        {parentHistoryItems.map((item) => (
                          <div
                            key={item.date}
                            className="rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-2xs"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-[10.5px] font-bold text-[#0F2942]">
                                  {item.date}
                                </p>
                                <p className="text-[8.5px] text-slate-400">
                                  {item.route}
                                </p>
                              </div>
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[8px] font-bold text-emerald-700">
                                <Check className="h-2.5 w-2.5" strokeWidth={3} />
                                Completed
                              </span>
                            </div>
                            <div className="mt-1.5 flex items-center justify-between text-[8.5px]">
                              <span className="inline-flex items-center gap-1 text-slate-400">
                                <Clock className="h-2.5 w-2.5" />
                                {item.time}
                              </span>
                              <span className="inline-flex items-center gap-1 font-semibold text-[#C88A16]">
                                <MapPin className="h-2.5 w-2.5" />
                                View route
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Nav */}
                    <ParentPhoneBottomNav activeTab="History" />
                  </motion.div>
                )}

                {activeApp === 'driver' && activePhase === 'during' && (
                  <motion.div
                    key="driver-during"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-full flex-col bg-[#F8FAFC]"
                  >
                    <div className="bg-[#0F2942] px-4 pb-3.5 pt-2.5 text-white">
                      <div className="mb-3 flex items-center justify-between text-[10.5px] font-semibold">
                        <span>7:14</span>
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
                            DRIVER APP
                          </p>
                          <p className="mt-0.5 text-[14.5px] font-bold leading-tight">
                            Route 04 · Morning
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[8px] font-bold tracking-wider">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                          ACTIVE
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">
                        <div className="flex items-center gap-2">
                          <BusFront className="h-3.5 w-3.5 text-slate-200" />
                          <div>
                            <p className="text-[10px] font-bold leading-tight">
                              PB-4821 · Kandy North
                            </p>
                            <p className="text-[8px] text-slate-300">
                              8 students · 6 stops
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col px-3 py-3">
                      <div className="rounded-xl border border-[#F2DFB6] bg-[#FFF8E6] p-3">
                        <p className="text-[8px] font-bold uppercase tracking-wider text-[#9E6600]">
                          NEXT STOP
                        </p>
                        <p className="mt-0.5 text-[11.5px] font-bold text-[#0F2942]">
                          Temple Road Junction
                        </p>
                        <div className="mt-1.5 flex items-center gap-3 text-[9px] text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-2.5 w-2.5 text-[#C88A16]" />2 min
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-2.5 w-2.5 text-[#C88A16]" />400 m
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between px-0.5">
                        <span className="text-[10px] font-bold text-[#0F2942]">
                          Student list
                        </span>
                        <span className="text-[9px] text-slate-400">
                          2 of 4 boarded
                        </span>
                      </div>

                      <div className="mt-2 space-y-2">
                        {[
                          { initial: 'A', name: 'Aarav Perera', grade: 'Grade 4', ok: true },
                          { initial: 'S', name: 'Sanuli Fernando', grade: 'Grade 3', ok: true },
                          { initial: 'D', name: 'Dinith Jayasuriya', grade: 'Grade 5', ok: false },
                          { initial: 'T', name: 'Tharushi Silva', grade: 'Grade 2', ok: false },
                        ].map((s) => (
                          <div
                            key={s.name}
                            className={`flex items-center justify-between rounded-xl border px-2.5 py-2 ${
                              s.ok
                                ? 'border-emerald-200/80 bg-emerald-50/70'
                                : 'border-slate-100 bg-white shadow-2xs'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`flex h-6 w-6 items-center justify-center rounded-full text-[9.5px] font-bold ${
                                  s.ok
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {s.initial}
                              </div>
                              <div>
                                <p className="text-[10.5px] font-bold leading-tight text-[#0F2942]">
                                  {s.name}
                                </p>
                                <p className="text-[8.5px] text-slate-400">
                                  {s.grade}
                                </p>
                              </div>
                            </div>
                            {s.ok ? (
                              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                                <Check className="h-3 w-3" strokeWidth={3} />
                              </span>
                            ) : (
                              <span className="rounded-md border border-[#F2DFB6] bg-[#FFF8E6] px-2 py-1 text-[8px] font-bold tracking-wider text-[#9E6600]">
                                CONFIRM
                              </span>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto flex items-center gap-2 pt-3">
                        <div className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#D99B16] py-2.5 text-[10.5px] font-bold text-white shadow-sm">
                          <Navigation className="h-3 w-3" />
                          <span>Share location</span>
                        </div>
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-500">
                          <AlertTriangle className="h-3.5 w-3.5" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeApp === 'driver' && activePhase === 'after' && (
                  <motion.div
                    key="driver-after"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-full flex-col bg-[#F8FAFC]"
                  >
                    <div className="border-b border-slate-100 bg-white px-4 pb-3 pt-2.5">
                      <div className="mb-2.5 flex items-center justify-between text-[10.5px] font-semibold text-[#0F2942]">
                        <span>7:46</span>
                        <div className="h-3.5 w-16 rounded-full bg-[#07101C]" />
                        <div className="flex items-center gap-1">
                          <Wifi className="h-3 w-3" />
                          <span className="inline-block h-2.5 w-4 rounded-[3px] border border-[#0F2942] p-[1px]">
                            <span className="block h-full w-full rounded-[1px] bg-[#0F2942]" />
                          </span>
                        </div>
                      </div>
                      <p className="text-[13.5px] font-bold text-[#0F2942]">
                        Trip summary
                      </p>
                    </div>

                    <div className="flex-1 space-y-3 px-3 py-3">
                      <div className="rounded-2xl bg-[#0F2942] p-4 text-white shadow-sm">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[8px] font-bold text-emerald-300">
                          COMPLETED · 7:44 AM
                        </span>
                        <p className="mt-2 text-lg font-extrabold">
                          4 of 4 Dropped Off
                        </p>
                        <p className="mt-0.5 text-[9.5px] text-slate-300">
                          PB-4821 · Kandy North Primary
                        </p>
                      </div>

                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                        <div className="flex items-center gap-2 text-emerald-800">
                          <ShieldCheck className="h-4 w-4 text-emerald-600" />
                          <span className="text-[11px] font-bold">
                            Bus safety clearance confirmed
                          </span>
                        </div>
                        <p className="mt-1 text-[9.5px] text-emerald-700">
                          All seats &amp; aisles inspected before closing shift.
                        </p>
                      </div>

                      <div className="space-y-2">
                        {[
                          'Aarav Perera · Dropped at 7:41 AM',
                          'Sanuli Fernando · Dropped at 7:42 AM',
                          'Dinith Jayasuriya · Dropped at 7:43 AM',
                          'Tharushi Silva · Dropped at 7:44 AM',
                        ].map((row) => (
                          <div
                            key={row}
                            className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-3 py-2 text-[9.5px] font-semibold text-[#0F2942]"
                          >
                            <span>{row}</span>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <p className="mt-3.5 text-center text-[11.5px] text-slate-400">
              Sample interface mockup — illustrative data only, not a live
              screenshot
            </p>
          </div>

          {/* Right Column: Interactive Journey State Cards */}
          <div className="space-y-4 lg:col-span-6">
            {stateCards[activeApp].map((card) => {
              const isSelected = activePhase === card.phase;
              return (
                <motion.button
                  key={`${activeApp}-${card.phase}`}
                  type="button"
                  onClick={() => setActivePhase(card.phase)}
                  whileHover={{ y: -3, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`w-full rounded-2xl border p-6 text-left transition-all sm:p-7 ${
                    isSelected
                      ? 'border-[#F2D184] bg-[#FEF4D8] shadow-sm'
                      : 'border-slate-200/80 bg-white hover:border-[#F2DFB6]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                        isSelected
                          ? 'bg-[#D99B16] text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                    </span>
                    <span
                      className={`text-[10.5px] font-bold uppercase tracking-[0.14em] ${
                        isSelected ? 'text-[#9E6600]' : 'text-slate-400'
                      }`}
                    >
                      {card.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-[18px] font-extrabold tracking-tight text-[#081F36]">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ParentPhoneBottomNav({ activeTab }: { activeTab: 'Home' | 'History' }) {
  const tabs = [
    { label: 'Home', icon: Home },
    { label: 'Track', icon: MapPin },
    { label: 'History', icon: History },
    { label: 'Profile', icon: User },
  ];

  return (
    <div className="grid grid-cols-4 border-t border-slate-100 bg-white py-2">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = tab.label === activeTab;
        return (
          <div
            key={tab.label}
            className={`flex flex-col items-center gap-0.5 ${
              isActive ? 'text-[#C88A16]' : 'text-slate-400'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span className="text-[8px] font-semibold">{tab.label}</span>
          </div>
        );
      })}
    </div>
  );
}
