import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  BusFront,
  Check,
  ChevronRight,
  Clock,
  Compass,
  MapPin,
  Navigation,
  Wifi,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const driverFeatureList = [
  'Driver and attendant login',
  'Assigned bus and route information',
  'Student information',
  'Boarding confirmation',
  'Drop-off confirmation',
  'Journey start and end',
  'GPS location sharing',
  'Emergency alerts',
  'Driver profile',
];

const sampleStudents = [
  { initial: 'A', name: 'Aarav Perera', grade: 'Grade 4', confirmed: true },
  { initial: 'S', name: 'Sanuli Fernando', grade: 'Grade 3', confirmed: true },
  { initial: 'D', name: 'Dinith Jayasuriya', grade: 'Grade 5', confirmed: false },
  { initial: 'T', name: 'Tharushi Silva', grade: 'Grade 2', confirmed: false },
];

export function FeaturesDriverSection() {
  return (
    <section className="bg-[#FCF7EA] py-20 sm:py-24">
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
              Driver &amp; Attendant App Features
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            What the vehicle team records.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
            Assigned journeys, student confirmations and the actions needed
            while the bus is moving.
          </p>
        </motion.div>

        {/* Two-Column Feature Checklist Card + Driver Phone Mockup */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Driver Features Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-2xs sm:p-9">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#1E40AF]">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[17.5px] font-extrabold tracking-tight text-[#081F36]">
                    Driver &amp; Attendant App Features
                  </h3>
                  <p className="mt-0.5 text-[13.5px] text-slate-500">
                    Tools for the people running each journey.
                  </p>
                </div>
              </div>

              <div className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {driverFeatureList.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] font-medium text-slate-700"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C88A16]"
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 px-1">
              <Link
                to="/driver-app"
                className="group inline-flex items-center gap-2 text-[14px] font-bold text-[#9E6600] transition hover:text-[#7A4D00]"
              >
                <span>Explore the Driver App</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Driver Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
          >
            <div className="relative flex h-[565px] w-[282px] flex-col overflow-hidden rounded-[44px] border-[8px] border-[#0D1829] bg-[#FCF8EC] shadow-phone sm:h-[590px] sm:w-[294px]">
              {/* Navy Header */}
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

              {/* Body */}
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
                  {sampleStudents.map((s) => (
                    <div
                      key={s.name}
                      className={`flex items-center justify-between rounded-xl border px-2.5 py-2 ${
                        s.confirmed
                          ? 'border-emerald-200/80 bg-emerald-50/75'
                          : 'border-slate-100 bg-white shadow-2xs'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`flex h-6 w-6 items-center justify-center rounded-full text-[9.5px] font-bold ${
                            s.confirmed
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
                      {s.confirmed ? (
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
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
