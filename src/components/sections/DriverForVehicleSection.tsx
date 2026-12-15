import { motion } from 'motion/react';
import {
  AlertTriangle,
  BusFront,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Navigation,
  Wifi,
} from 'lucide-react';

const vehicleHighlights = [
  'One-tap confirmation',
  'Works one-handed',
  'Emergency action',
];

const sampleStudents = [
  { initial: 'A', name: 'Aarav Perera', grade: 'Grade 4', confirmed: true },
  { initial: 'S', name: 'Sanuli Fernando', grade: 'Grade 3', confirmed: true },
  { initial: 'D', name: 'Dinith Jayasuriya', grade: 'Grade 5', confirmed: false },
  { initial: 'T', name: 'Tharushi Silva', grade: 'Grade 2', confirmed: false },
];

export function DriverForVehicleSection() {
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Phone Mockup Column */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="flex justify-center lg:col-span-6 lg:justify-start"
        >
          <div className="relative mx-auto px-4 sm:px-8">
            {/* Driver App Phone Frame */}
            <div className="relative flex h-[565px] w-[282px] flex-col overflow-hidden rounded-[44px] border-[8px] border-[#0D1829] bg-[#F8FAFC] shadow-phone sm:h-[590px] sm:w-[294px]">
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

              {/* Inner Screen Content */}
              <div className="flex flex-1 flex-col bg-[#FCF8EC] px-3 py-3">
                {/* Next Stop Card */}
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

                {/* Student List Header */}
                <div className="mt-3 flex items-center justify-between px-0.5">
                  <span className="text-[10px] font-bold text-[#0F2942]">
                    Student list
                  </span>
                  <span className="text-[9px] text-slate-400">
                    2 of 4 boarded
                  </span>
                </div>

                {/* Student Rows */}
                <div className="mt-2 space-y-2">
                  {sampleStudents.map((student) => (
                    <div
                      key={student.name}
                      className={`flex items-center justify-between rounded-xl border px-2.5 py-2 ${
                        student.confirmed
                          ? 'border-emerald-200/80 bg-emerald-50/75'
                          : 'border-slate-100 bg-white shadow-2xs'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`flex h-6 w-6 items-center justify-center rounded-full text-[9.5px] font-bold ${
                            student.confirmed
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {student.initial}
                        </div>
                        <div>
                          <p className="text-[10.5px] font-bold leading-tight text-[#0F2942]">
                            {student.name}
                          </p>
                          <p className="text-[8.5px] text-slate-400">
                            {student.grade}
                          </p>
                        </div>
                      </div>

                      {student.confirmed ? (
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

                {/* Bottom Action Buttons */}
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

            {/* Top-Right Floating Next Stop Badge */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="absolute -right-2 top-24 z-20 sm:-right-4"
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
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold leading-tight text-[#081F36]">
                    Next stop
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                    Temple Road · 2 min
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Bottom-Left Floating Boarding Progress Card */}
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
                    2 of 4 boarded
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                    Confirm the rest at the next stop
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E2] px-3.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
              For The Vehicle
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            Built for a moving bus,
            <br />
            not a desk.
          </h2>

          <p className="mt-5 max-w-xl text-[15.5px] leading-[1.7] text-slate-600">
            Large actions, a short list of what matters now, and no ambiguity
            about which students still need confirming.
          </p>

          <p className="mt-4 max-w-xl text-[15.5px] leading-[1.7] text-slate-600">
            The Driver App is deliberately narrow in scope. It shows the
            assigned journey, the next stop and the student list — then gets out
            of the way. Administrative detail stays off the bus.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {vehicleHighlights.map((item) => (
              <span
                key={item}
                className="rounded-full bg-[#FCF5E3] px-3.5 py-1.5 text-[12px] font-medium text-[#5A6778]"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
