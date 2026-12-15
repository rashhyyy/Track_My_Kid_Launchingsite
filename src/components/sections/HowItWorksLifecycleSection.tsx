import { motion } from 'motion/react';
import {
  BusFront,
  Calendar,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Clock,
  History,
  Home,
  LogOut,
  MapPin,
  PlayCircle,
  Radio,
  Route,
  User,
  Users,
  Wifi,
} from 'lucide-react';

const lifecycleStages = [
  {
    title: 'Before the journey',
    description:
      'The bus, route and student list for the journey are already configured, so the vehicle team does not retype anything at the roadside.',
    icon: Calendar,
  },
  {
    title: 'Journey begins',
    description:
      'The driver starts the journey in the Driver App. From this point the journey is active and location information can be shared.',
    icon: PlayCircle,
  },
  {
    title: 'During the journey',
    description:
      'Students are confirmed as they board, and parents can follow the journey state and progress available for their child.',
    icon: Route,
  },
  {
    title: 'Drop-off',
    description:
      'Each student is confirmed at drop-off. The parent receives the update recorded for that stage.',
    icon: LogOut,
  },
  {
    title: 'Journey complete',
    description:
      'The journey is closed and kept in history for both the parent and the vehicle team.',
    icon: CheckCheck,
  },
];

const parentBottomTabs = [
  { label: 'Home', icon: Home, active: true },
  { label: 'Track', icon: MapPin, active: false },
  { label: 'History', icon: History, active: false },
  { label: 'Profile', icon: User, active: false },
];

const driverStudents = [
  { initial: 'A', name: 'Aarav Perera', grade: 'Grade 4', ok: true },
  { initial: 'S', name: 'Sanuli Fernando', grade: 'Grade 3', ok: true },
  { initial: 'D', name: 'Dinith Jayasuriya', grade: 'Grade 5', ok: false },
  { initial: 'T', name: 'Tharushi Silva', grade: 'Grade 2', ok: false },
];

export function HowItWorksLifecycleSection() {
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Heading + 5 Lifecycle Stages */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E2] px-3.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
              The Journey Lifecycle
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            What happens at each
            <br />
            stage.
          </h2>

          <p className="mt-4 max-w-lg text-[15.5px] leading-[1.68] text-slate-600">
            A journey is not one moment. The platform keeps the record
            consistent as it moves through the school day.
          </p>

          {/* 5 Lifecycle Rows */}
          <div className="mt-8 space-y-5">
            {lifecycleStages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 4 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    opacity: {
                      duration: 0.4,
                      delay: index * 0.06,
                      ease: 'easeOut',
                    },
                    x: { type: 'spring', stiffness: 340, damping: 24 },
                  }}
                  className="group flex items-start gap-4"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-[#FDFBF6] text-[#0F2942] shadow-2xs transition-colors duration-200 group-hover:border-[#E8C574] group-hover:bg-[#FFF4D6] group-hover:text-[#9E6600]">
                    <Icon className="h-4 w-4" />
                  </div>

                  <div>
                    <h3 className="text-[15.5px] font-extrabold tracking-tight text-[#081F36]">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.62] text-slate-600">
                      {stage.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Column: Dual Parent + Driver Sample Interfaces */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:items-end sm:gap-5">
            {/* Left Phone: Parent */}
            <div className="flex flex-col items-center">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="flex h-[460px] w-[228px] flex-col overflow-hidden rounded-[36px] border-[7px] border-[#0D1829] bg-[#FCF8EC] shadow-phone sm:h-[476px] sm:w-[236px]"
              >
                {/* Header */}
                <div className="bg-[#0F2942] px-3.5 pb-3 pt-2 text-white">
                  <div className="mb-2 flex items-center justify-between text-[9px] font-semibold">
                    <span>7:38</span>
                    <div className="h-2.5 w-12 rounded-full bg-[#07101C]" />
                    <div className="flex items-center gap-1">
                      <Wifi className="h-2.5 w-2.5" />
                      <span className="inline-block h-2 w-3.5 rounded-[2px] border border-white/80 p-[1px]">
                        <span className="block h-full w-full rounded-[1px] bg-white" />
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 pr-1">
                      <p className="text-[7px] font-bold uppercase tracking-wider text-slate-300">
                        PARENT APP
                      </p>
                      <p className="mt-0.5 truncate text-[12px] font-bold leading-tight">
                        Good morning, Nadeesha
                      </p>
                    </div>
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/20 bg-blue-400/25 text-[8.5px] font-bold">
                      NP
                    </div>
                  </div>
                </div>

                {/* Inner Content */}
                <div className="flex flex-1 flex-col gap-2 px-2.5 py-2.5">
                  <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-white px-2.5 py-1.5 shadow-2xs">
                    <div className="flex items-center gap-1.5">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FEF4D9] text-[#C88A16]">
                        <Users className="h-2.5 w-2.5" />
                      </div>
                      <p className="text-[9px] font-bold text-[#0F2942]">
                        Aarav Perera{' '}
                        <span className="font-medium text-slate-400">
                          · Grade 4
                        </span>
                      </p>
                    </div>
                    <ChevronDown className="h-3 w-3 text-slate-400" />
                  </div>

                  {/* Mini Map */}
                  <div className="relative h-[126px] overflow-hidden rounded-xl border border-slate-100 bg-[#FAF7EE]">
                    <div className="grid h-full grid-cols-4 grid-rows-3 gap-1.5 p-1.5">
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
                      viewBox="0 0 240 140"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      fill="none"
                    >
                      <path
                        d="M 58 104 L 58 48 L 192 48"
                        stroke="#D99B26"
                        strokeWidth="2.5"
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                      />
                      <circle cx="58" cy="104" r="3" fill="#64748B" />
                      <circle cx="58" cy="48" r="3" fill="#D99B26" />
                      <circle cx="192" cy="48" r="3" fill="#64748B" />
                    </svg>
                    <motion.div
                      animate={{ x: [0, 56, 0] }}
                      transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="absolute left-[46px] top-[34px] flex h-5 w-5 items-center justify-center rounded-full bg-[#E5A01D] text-white shadow-md ring-2 ring-white"
                    >
                      <BusFront className="h-3 w-3" />
                    </motion.div>
                    <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[7.5px] font-semibold text-[#0F2942] shadow-sm">
                      <Clock className="h-2 w-2 text-[#D99B26]" />
                      <span>12 min to school</span>
                    </div>
                    <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md bg-[#0F2942] px-2 py-0.5 text-[7.5px] font-bold text-white shadow-sm">
                      <Radio className="h-2 w-2 text-emerald-400" />
                      <span>Live</span>
                    </div>
                  </div>

                  {/* Progress Card */}
                  <div className="rounded-lg border border-slate-100 bg-white p-2.5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span className="text-[9px] font-bold text-[#0F2942]">
                          On the way to school
                        </span>
                      </div>
                      <span className="rounded bg-emerald-50 px-1 py-0.5 text-[6.5px] font-bold text-emerald-700">
                        ON TIME
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-3/4 rounded-full bg-[#E5A01D]" />
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[7px] text-slate-400">
                      <span>Departed 7:12</span>
                      <span>Arrives 7:44</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-white px-2.5 py-1.5 shadow-2xs">
                    <div className="flex items-center gap-1.5">
                      <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <Check className="h-2 w-2" strokeWidth={3} />
                      </span>
                      <span className="text-[8.5px] font-semibold text-[#0F2942]">
                        Boarded at 7:12
                      </span>
                    </div>
                    <span className="text-[8px] text-slate-400">Pickup</span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-white px-2.5 py-1.5 shadow-2xs">
                    <div className="flex items-center gap-1.5">
                      <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-100 text-[#C88A16]">
                        <Clock className="h-2 w-2" />
                      </span>
                      <span className="text-[8.5px] font-semibold text-[#0F2942]">
                        Arriving at school
                      </span>
                    </div>
                    <span className="text-[8px] text-slate-400">Expected</span>
                  </div>
                </div>

                {/* Bottom Nav */}
                <div className="grid grid-cols-4 border-t border-slate-100 bg-white py-1.5">
                  {parentBottomTabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <div
                        key={tab.label}
                        className={`flex flex-col items-center gap-0.5 ${
                          tab.active ? 'text-[#C88A16]' : 'text-slate-400'
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        <span className="text-[7px] font-semibold">
                          {tab.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              <span className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                Parent
              </span>
            </div>

            {/* Right Phone: Driver (slightly elevated like screenshot) */}
            <div className="flex flex-col items-center sm:-translate-y-6">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="flex h-[460px] w-[228px] flex-col overflow-hidden rounded-[36px] border-[7px] border-[#0D1829] bg-[#FCF8EC] shadow-phone sm:h-[476px] sm:w-[236px]"
              >
                {/* Header */}
                <div className="bg-[#0F2942] px-3.5 pb-3 pt-2 text-white">
                  <div className="mb-2 flex items-center justify-between text-[9px] font-semibold">
                    <span>7:14</span>
                    <div className="h-2.5 w-12 rounded-full bg-[#07101C]" />
                    <div className="flex items-center gap-1">
                      <Wifi className="h-2.5 w-2.5" />
                      <span className="inline-block h-2 w-3.5 rounded-[2px] border border-white/80 p-[1px]">
                        <span className="block h-full w-full rounded-[1px] bg-white" />
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[7px] font-bold uppercase tracking-wider text-slate-300">
                        DRIVER APP
                      </p>
                      <p className="mt-0.5 text-[12px] font-bold leading-tight">
                        Route 04 · Morning
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[7px] font-bold tracking-wider">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      ACTIVE
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between rounded-lg bg-white/10 px-2.5 py-1.5">
                    <div className="flex items-center gap-1.5">
                      <BusFront className="h-3 w-3 text-slate-200" />
                      <div>
                        <p className="text-[8.5px] font-bold leading-tight">
                          PB-4821 · Kandy North
                        </p>
                        <p className="text-[7px] text-slate-300">
                          8 students · 6 stops
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-3 w-3 text-slate-300" />
                  </div>
                </div>

                {/* Inner Content */}
                <div className="flex flex-1 flex-col px-2.5 py-2.5">
                  <div className="rounded-lg border border-[#F2DFB6] bg-[#FFF8E6] p-2.5">
                    <p className="text-[7px] font-bold uppercase tracking-wider text-[#9E6600]">
                      NEXT STOP
                    </p>
                    <p className="mt-0.5 text-[10px] font-bold text-[#0F2942]">
                      Temple Road Junction
                    </p>
                    <div className="mt-1 flex items-center gap-2.5 text-[8px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-2 w-2 text-[#C88A16]" />2 min
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-2 w-2 text-[#C88A16]" />400 m
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between px-0.5">
                    <span className="text-[9px] font-bold text-[#0F2942]">
                      Student list
                    </span>
                    <span className="text-[8px] text-slate-400">
                      2 of 4 boarded
                    </span>
                  </div>

                  <div className="mt-1.5 space-y-1.5">
                    {driverStudents.map((s) => (
                      <div
                        key={s.name}
                        className={`flex items-center justify-between rounded-lg border px-2 py-1.5 ${
                          s.ok
                            ? 'border-emerald-200/80 bg-emerald-50/75'
                            : 'border-slate-100 bg-white shadow-2xs'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={`flex h-5 w-5 items-center justify-center rounded-full text-[8px] font-bold ${
                              s.ok
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {s.initial}
                          </div>
                          <div>
                            <p className="text-[9px] font-bold leading-tight text-[#0F2942]">
                              {s.name}
                            </p>
                            <p className="text-[7.5px] text-slate-400">
                              {s.grade}
                            </p>
                          </div>
                        </div>
                        {s.ok ? (
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                          </span>
                        ) : (
                          <span className="rounded border border-[#F2DFB6] bg-[#FFF8E6] px-1.5 py-0.5 text-[7px] font-bold text-[#9E6600]">
                            CONFIRM
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <span className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                Driver
              </span>
            </div>
          </div>

          <p className="mt-4 text-center text-[11.5px] text-slate-400">
            Sample application interfaces — illustrative data only
          </p>
        </motion.div>
      </div>
    </section>
  );
}
