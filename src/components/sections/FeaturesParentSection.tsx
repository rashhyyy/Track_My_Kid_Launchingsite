import { motion } from 'motion/react';
import {
  ArrowRight,
  BusFront,
  Check,
  ChevronDown,
  Clock,
  History,
  Home,
  MapPin,
  Radio,
  User,
  Users,
  Wifi,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const parentFeatureList = [
  'Parent registration and login',
  'Child information',
  'Live bus tracking',
  'Journey status and updates',
  'Boarding notifications',
  'Drop-off notifications',
  'Journey history',
  'Parent profile',
];

const parentBottomTabs = [
  { label: 'Home', icon: Home, active: true },
  { label: 'Track', icon: MapPin, active: false },
  { label: 'History', icon: History, active: false },
  { label: 'Profile', icon: User, active: false },
];

export function FeaturesParentSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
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
              Parent App Features
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            What families can see and do.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
            The Parent App stays focused on the journey of the children linked
            to that account.
          </p>
        </motion.div>

        {/* Two-Column Phone + Feature Checklist Card */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Parent Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="flex justify-center lg:col-span-5 lg:justify-start"
          >
            <div className="relative flex h-[565px] w-[282px] flex-col overflow-hidden rounded-[44px] border-[8px] border-[#0D1829] bg-[#FCF8EC] shadow-phone sm:h-[590px] sm:w-[294px]">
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

              {/* Screen Body */}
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
              <div className="grid grid-cols-4 border-t border-slate-100 bg-white py-2">
                {parentBottomTabs.map((tab) => {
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
          </motion.div>

          {/* Right Column: Parent App Features Checklist Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-[#EFE5CC] bg-[#FDFBF5] p-7 shadow-2xs sm:p-9">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#B87B0A]">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[17.5px] font-extrabold tracking-tight text-[#081F36]">
                    Parent App Features
                  </h3>
                  <p className="mt-0.5 text-[13.5px] text-slate-500">
                    What families can see and do in the Parent App.
                  </p>
                </div>
              </div>

              <div className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {parentFeatureList.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-[14px] font-medium text-slate-700"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-[#C88A16]"
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 px-1">
              <Link
                to="/parent-app"
                className="group inline-flex items-center gap-2 text-[14px] font-bold text-[#9E6600] transition hover:text-[#7A4D00]"
              >
                <span>Explore the Parent App</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
