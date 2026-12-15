import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  BusFront,
  Check,
  CheckCheck,
  ChevronRight,
  Clock,
  Compass,
  History,
  Home,
  MapPin,
  Navigation,
  Radio,
  User,
  Users,
  Wifi,
} from 'lucide-react';

interface TwoApplicationsSectionProps {
  onOpenWaitlist: () => void;
}

const parentFeatures = [
  'Parent registration & login',
  'Child information',
  'Live bus tracking',
  'Journey status',
  'Boarding & drop-off updates',
  'Notifications',
  'Journey history',
  'Parent profile',
];

const phoneNavItems = [
  { label: 'Home', icon: Home, active: true },
  { label: 'Track', icon: MapPin, active: false },
  { label: 'History', icon: History, active: false },
  { label: 'Profile', icon: User, active: false },
];

const driverFeatures = [
  'Driver & attendant login',
  'Assigned bus and route',
  'Student information',
  'Boarding confirmation',
  'Drop-off confirmation',
  'Journey start & end',
  'GPS location sharing',
  'Emergency alerts',
];

interface MockStudent {
  id: string;
  initial: string;
  name: string;
  grade: string;
  boarded: boolean;
}

const initialDriverStudents: MockStudent[] = [
  { id: 's1', initial: 'A', name: 'Aarav Perera', grade: 'Grade 4', boarded: true },
  { id: 's2', initial: 'S', name: 'Sanuli Fernando', grade: 'Grade 3', boarded: true },
  { id: 's3', initial: 'D', name: 'Dinith Jayasuriya', grade: 'Grade 5', boarded: false },
  { id: 's4', initial: 'T', name: 'Tharushi Silva', grade: 'Grade 2', boarded: false },
];

export function TwoApplicationsSection({
  onOpenWaitlist,
}: TwoApplicationsSectionProps) {
  const [driverStudents, setDriverStudents] = useState<MockStudent[]>(
    initialDriverStudents
  );
  const [sharingLive, setSharingLive] = useState<boolean>(false);

  const boardedCount = driverStudents.filter((s) => s.boarded).length;

  const toggleStudentConfirm = (id: string) => {
    setDriverStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, boarded: !s.boarded } : s))
    );
  };
  return (
    <section
      id="features"
      className="bg-[#FCF7EA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF0C9] px-3.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
              Two Applications
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            One platform, two focused
            <br />
            experiences.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
            Each application concentrates on the job that role actually does — no
            unnecessary screens, no shared interface trying to serve everyone at
            once.
          </p>
        </motion.div>

        {/* Parent App Showcase Row */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Upright iPhone Frame (Same Hero Proportions: 282x565 / 294x590) */}
          <div className="flex justify-center lg:col-span-5 lg:justify-start lg:pl-4">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="relative flex h-[565px] w-[282px] flex-col overflow-hidden rounded-[44px] border-[8px] border-[#0D1829] bg-[#F8FAFC] shadow-phone sm:h-[590px] sm:w-[294px]"
              >
                {/* Dark Navy Top Header inside Phone */}
                <div className="bg-[#0F2942] px-4 pb-4 pt-2.5 text-white">
                  {/* Status Bar */}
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

                  {/* Greeting Row */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8.5px] font-bold uppercase tracking-wider text-slate-300">
                        PARENT APP
                      </p>
                      <p className="mt-0.5 text-[14.5px] font-bold leading-tight text-white">
                        Good morning, Nadeesha
                      </p>
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-blue-400/25 text-[10.5px] font-bold text-white">
                      NP
                    </div>
                  </div>
                </div>

                {/* Main Scrollable-Look Phone Content */}
                <div className="flex-1 space-y-2.5 px-3 py-3">
                  {/* Child Card */}
                  <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-2xs">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FEF4D9] text-[#C88A16]">
                      <Users className="h-3 w-3" />
                    </div>
                    <p className="text-[11px] font-bold text-[#0F2942]">
                      Aarav Perera{' '}
                      <span className="font-medium text-slate-400">· Grade 4</span>
                    </p>
                  </div>

                  {/* Embedded Mini Route Map */}
                  <div className="relative h-[175px] overflow-hidden rounded-2xl border border-slate-100 bg-[#FAF7EE]">
                    <div className="grid h-full grid-cols-4 grid-rows-3 gap-2 p-2">
                      <div className="rounded bg-[#EFEAD9]" />
                      <div className="rounded bg-[#EFEAD9]" />
                      <div className="rounded bg-[#E5EDE2]" />
                      <div className="rounded bg-[#EFEAD9]" />
                      <div className="rounded bg-[#EFEAD9]" />
                      <div className="rounded bg-[#EFEAD9]" />
                      <div className="rounded bg-[#EFEAD9]" />
                      <div className="rounded bg-[#EFEAD9]" />
                      <div className="rounded bg-[#E5EDE2]" />
                      <div className="rounded bg-[#EFEAD9]" />
                      <div className="rounded bg-[#EFEAD9]" />
                      <div className="rounded bg-[#EFEAD9]" />
                    </div>

                    {/* Dashed Route Line */}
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

                    {/* Animated Bus Dot Gliding Along Route */}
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

                    {/* Bottom Map Badges */}
                    <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[8.5px] font-semibold text-[#0F2942] shadow-sm">
                      <Clock className="h-2.5 w-2.5 text-[#D99B26]" />
                      <span>12 min to school</span>
                    </div>

                    <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-lg bg-[#0F2942] px-2.5 py-1 text-[8.5px] font-bold text-white shadow-sm">
                      <Radio className="h-2.5 w-2.5 text-emerald-400" />
                      <span>Live</span>
                    </div>
                  </div>

                  {/* On The Way Progress Card */}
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
                      <motion.div
                        initial={{ width: '25%' }}
                        whileInView={{ width: '74%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className="h-full rounded-full bg-[#E5A01D]"
                      />
                    </div>

                    <div className="mt-1.5 flex items-center justify-between text-[8px] font-medium text-slate-400">
                      <span>Departed 7:12</span>
                      <span>Arrives 7:44</span>
                    </div>
                  </div>

                  {/* Journey Event Rows */}
                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-3 py-2.5 shadow-2xs">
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

                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-3 py-2.5 shadow-2xs">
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

                {/* Bottom Phone Navigation Bar */}
                <div className="grid grid-cols-4 border-t border-slate-100 bg-white py-2">
                  {phoneNavItems.map((nav) => {
                    const NavIcon = nav.icon;
                    return (
                      <div
                        key={nav.label}
                        className={`flex flex-col items-center gap-0.5 ${
                          nav.active ? 'text-[#C88A16]' : 'text-slate-400'
                        }`}
                      >
                        <NavIcon className="h-3.5 w-3.5" />
                        <span className="text-[8px] font-semibold">{nav.label}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Floating Top-Right Callout Badge Overlapping Phone */}
              <motion.div
                initial={{ opacity: 0, x: 16, scale: 0.94 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="absolute -right-6 top-[68px] z-20 hidden rounded-2xl border border-slate-100 bg-white px-4 py-2.5 shadow-card sm:-right-12 sm:block"
              >
                <p className="text-[8.5px] font-bold uppercase tracking-wider text-slate-400">
                  PARENT APP
                </p>
                <p className="mt-0.5 text-[12px] font-bold text-[#0F2942]">
                  Journey in progress
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Parent App Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-1 shadow-2xs">
                <Users className="h-3.5 w-3.5 text-[#C88A16]" />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8C5B00]">
                  Parent Mobile App
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEFC7] px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8C5B00]">
                  Coming Soon
                </span>
              </span>
            </div>

            {/* Heading */}
            <h3 className="mt-5 text-3xl font-extrabold leading-[1.14] tracking-tight text-[#081F36] sm:text-4xl lg:text-[40px]">
              Peace of Mind, Right in Your
              <br className="hidden sm:inline" /> Hands.
            </h3>

            {/* Description */}
            <p className="mt-4 max-w-xl text-[15.5px] leading-[1.7] text-slate-600">
              Stay connected to your child&apos;s school transportation journey
              with a mobile experience designed for parents.
            </p>

            {/* Two-Column Feature Checklist */}
            <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {parentFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2.5 text-[14.5px] font-medium text-slate-700"
                >
                  <CheckCheck
                    className="h-4 w-4 shrink-0 text-[#C88A16]"
                    strokeWidth={2.2}
                  />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenWaitlist}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0F2942] px-7 py-3.5 text-[14px] font-semibold text-white shadow-md transition hover:bg-[#173A5C] active:scale-[0.98]"
              >
                <span>Join the Waitlist</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <Link
                to="/parent-app"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-[14px] font-semibold text-[#0F2942] shadow-2xs transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
              >
                Explore the Parent App
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Driver & Attendant App Showcase Row */}
        <div className="mt-24 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Driver & Attendant App Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-1 shadow-2xs">
                <Compass className="h-3.5 w-3.5 text-[#0F2942]" />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0F2942]">
                  Driver &amp; Attendant Mobile App
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEFC7] px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8C5B00]">
                  Coming Soon
                </span>
              </span>
            </div>

            {/* Heading */}
            <h3 className="mt-5 text-3xl font-extrabold leading-[1.14] tracking-tight text-[#081F36] sm:text-4xl lg:text-[40px]">
              Supporting Every Journey
              <br className="hidden sm:inline" /> Along the Way.
            </h3>

            {/* Description */}
            <p className="mt-4 max-w-xl text-[15.5px] leading-[1.7] text-slate-600">
              A dedicated mobile experience designed to help drivers and
              attendants manage school transportation activities efficiently.
            </p>

            {/* Two-Column Feature Checklist */}
            <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {driverFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2.5 text-[14.5px] font-medium text-slate-700"
                >
                  <CheckCheck
                    className="h-4 w-4 shrink-0 text-[#C88A16]"
                    strokeWidth={2.2}
                  />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenWaitlist}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0F2942] px-7 py-3.5 text-[14px] font-semibold text-white shadow-md transition hover:bg-[#173A5C] active:scale-[0.98]"
              >
                <span>Join the Waitlist</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <Link
                to="/driver-app"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-[14px] font-semibold text-[#0F2942] shadow-2xs transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
              >
                Explore the Driver App
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Upright Driver App Phone Frame (Same Hero Proportions: 282x565 / 294x590) */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end lg:pr-4">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="relative flex h-[565px] w-[282px] flex-col overflow-hidden rounded-[44px] border-[8px] border-[#0D1829] bg-[#F8FAFC] shadow-phone sm:h-[590px] sm:w-[294px]"
              >
                {/* Dark Navy Top Header inside Driver Phone */}
                <div className="bg-[#0F2942] px-4 pb-3.5 pt-2.5 text-white">
                  {/* Status Bar */}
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

                  {/* Driver Route Row */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8px] font-bold uppercase tracking-wider text-slate-300">
                        DRIVER APP
                      </p>
                      <p className="mt-0.5 text-[14.5px] font-bold leading-tight text-white">
                        Route 04 · Morning
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[8px] font-bold tracking-wider text-white">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      ACTIVE
                    </span>
                  </div>

                  {/* Assigned Bus Banner inside Header */}
                  <div className="mt-3 flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/10 text-slate-200">
                        <BusFront className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold leading-tight text-white">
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

                {/* Main Driver Content */}
                <div className="flex flex-1 flex-col px-3 py-3">
                  {/* Next Stop Card */}
                  <div className="rounded-xl border border-[#F2DFB6] bg-[#FFF8E6] p-3">
                    <p className="text-[8px] font-bold uppercase tracking-wider text-[#9E6600]">
                      NEXT STOP
                    </p>
                    <p className="mt-0.5 text-[11.5px] font-bold text-[#0F2942]">
                      Temple Road Junction
                    </p>
                    <div className="mt-1.5 flex items-center gap-3 text-[9px] font-medium text-slate-500">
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
                    <p className="text-[10px] font-bold text-[#0F2942]">
                      Student list
                    </p>
                    <p className="text-[9px] font-medium text-slate-400">
                      {boardedCount} of {driverStudents.length} boarded
                    </p>
                  </div>

                  {/* Interactive Student Rows */}
                  <div className="mt-2 space-y-2">
                    {driverStudents.map((student) => (
                      <div
                        key={student.id}
                        className={`flex items-center justify-between rounded-xl border px-2.5 py-2 transition-colors ${
                          student.boarded
                            ? 'border-emerald-200/80 bg-emerald-50/70'
                            : 'border-slate-100 bg-white shadow-2xs'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`flex h-6 w-6 items-center justify-center rounded-full text-[9.5px] font-bold ${
                              student.boarded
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

                        {student.boarded ? (
                          <button
                            type="button"
                            onClick={() => toggleStudentConfirm(student.id)}
                            title="Tap to undo"
                            className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white transition hover:bg-emerald-600"
                          >
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => toggleStudentConfirm(student.id)}
                            className="rounded-md border border-[#F2DFB6] bg-[#FFF8E6] px-2 py-1 text-[8px] font-bold tracking-wider text-[#9E6600] transition hover:bg-[#FCEFC7]"
                          >
                            CONFIRM
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Bottom Share Location & Alert Buttons */}
                  <div className="mt-auto flex items-center gap-2 pt-3">
                    <button
                      type="button"
                      onClick={() => setSharingLive((prev) => !prev)}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-[10.5px] font-bold text-white shadow-sm transition ${
                        sharingLive
                          ? 'bg-emerald-600 hover:bg-emerald-700'
                          : 'bg-[#D99B16] hover:bg-[#C28810]'
                      }`}
                    >
                      <Navigation className="h-3 w-3" />
                      <span>{sharingLive ? 'Sharing live GPS' : 'Share location'}</span>
                    </button>

                    <button
                      type="button"
                      aria-label="Emergency alert"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-500 transition hover:bg-rose-100"
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Floating Bottom-Left Confirmation Pill Overlapping Phone */}
              <motion.div
                initial={{ opacity: 0, x: -16, scale: 0.94 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="absolute -left-6 bottom-16 z-20 hidden items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card sm:-left-16 sm:flex"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
                  <Check className="h-4 w-4" strokeWidth={2.6} />
                </div>
                <div>
                  <p className="text-[12px] font-bold leading-tight text-[#0F2942]">
                    Drop-off confirmed
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {boardedCount + 1} students · 7:41 AM
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
