import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  Bell,
  BusFront,
  Compass,
  GraduationCap,
  Home,
  MapPin,
  MousePointerClick,
  ShieldCheck,
  Users,
  Wifi,
} from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface SchoolRoute {
  id: string;
  name: string;
  shortName: string;
  busNumber: string;
  arrivalWindow: string;
  etaLabel: string;
  boardedText: string;
  pin: Point;
  pathD: string;
  waypoints: Point[];
}

// SVG coordinate space: 280 x 460 (matches tall upright full-screen map)
const HOME_POS: Point = { x: 56, y: 120 };

const SCHOOL_ROUTES: SchoolRoute[] = [
  {
    id: 'kandy-north',
    name: 'Kandy North Primary',
    shortName: 'Kandy North',
    busNumber: 'Bus 04',
    arrivalWindow: 'Arrival 7:44 AM',
    etaLabel: '4 min from school',
    boardedText: 'Aarav boarded Bus 04',
    pin: { x: 222, y: 318 },
    pathD: 'M 56 120 L 56 248 L 152 248 L 152 318 L 222 318',
    waypoints: [
      { x: 56, y: 120 },
      { x: 56, y: 248 },
      { x: 152, y: 248 },
      { x: 152, y: 318 },
      { x: 222, y: 318 },
    ],
  },
  {
    id: 'temple-view',
    name: "Temple View Girls'",
    shortName: 'Temple View',
    busNumber: 'Bus 07',
    arrivalWindow: 'Arrival 7:52 AM',
    etaLabel: '6 min from school',
    boardedText: 'Aarav boarded Bus 07',
    pin: { x: 222, y: 132 },
    pathD: 'M 56 120 L 146 120 L 146 184 L 222 184 L 222 132',
    waypoints: [
      { x: 56, y: 120 },
      { x: 146, y: 120 },
      { x: 146, y: 184 },
      { x: 222, y: 184 },
      { x: 222, y: 132 },
    ],
  },
  {
    id: 'lake-academy',
    name: 'Lake Road Academy',
    shortName: 'Lake Road',
    busNumber: 'Bus 11',
    arrivalWindow: 'Arrival 7:58 AM',
    etaLabel: '8 min from school',
    boardedText: 'Aarav boarded Bus 11',
    pin: { x: 76, y: 326 },
    pathD: 'M 56 120 L 56 290 L 76 290 L 76 326',
    waypoints: [
      { x: 56, y: 120 },
      { x: 56, y: 290 },
      { x: 76, y: 290 },
      { x: 76, y: 326 },
    ],
  },
];

function interpolateAlongPath(waypoints: Point[], progress: number): Point {
  if (waypoints.length === 0) return { x: 0, y: 0 };
  if (waypoints.length === 1) return waypoints[0];

  const segLengths: number[] = [];
  let totalLength = 0;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const len = Math.hypot(
      waypoints[i + 1].x - waypoints[i].x,
      waypoints[i + 1].y - waypoints[i].y
    );
    segLengths.push(len);
    totalLength += len;
  }

  let remaining = Math.max(0, Math.min(1, progress)) * totalLength;
  for (let i = 0; i < segLengths.length; i++) {
    const segLen = segLengths[i];
    if (remaining <= segLen || i === segLengths.length - 1) {
      const t = segLen === 0 ? 0 : remaining / segLen;
      return {
        x: waypoints[i].x + (waypoints[i + 1].x - waypoints[i].x) * t,
        y: waypoints[i].y + (waypoints[i + 1].y - waypoints[i].y) * t,
      };
    }
    remaining -= segLen;
  }

  return waypoints[waypoints.length - 1];
}

export function PhoneShowcase() {
  const [selectedSchoolId, setSelectedSchoolId] = useState<string>('kandy-north');
  const [busProgress, setBusProgress] = useState<number>(0.15);
  const [ambientTick, setAmbientTick] = useState<number>(0);
  const [featureStartIndex, setFeatureStartIndex] = useState<number>(0);
  const lastTimeRef = useRef<number | null>(null);

  const selectedRoute = useMemo(
    () =>
      SCHOOL_ROUTES.find((route) => route.id === selectedSchoolId) ??
      SCHOOL_ROUTES[0],
    [selectedSchoolId]
  );

  // Smooth slow 60fps animation (~22 seconds per Home -> School trip)
  useEffect(() => {
    setBusProgress(0.04);
    lastTimeRef.current = null;
    let frameId = 0;

    const step = (timestamp: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp;
      }
      const dt = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      // 22 seconds from Home (0) -> School (1), brief pause at school then restart
      setBusProgress((prev) => {
        const next = prev + dt / 22;
        return next >= 1.08 ? 0 : next;
      });
      setAmbientTick((prev) => (prev + dt / 28) % 1);

      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [selectedSchoolId]);

  const clampedProgress = Math.min(1, busProgress);

  const activeBusPos = useMemo(
    () => interpolateAlongPath(selectedRoute.waypoints, clampedProgress),
    [selectedRoute, clampedProgress]
  );

  const secondaryBuses = useMemo(() => {
    return SCHOOL_ROUTES.filter((r) => r.id !== selectedRoute.id).map((r, idx) => {
      const offsetProgress = (ambientTick + (idx === 0 ? 0.35 : 0.68)) % 1;
      return {
        route: r,
        pos: interpolateAlongPath(r.waypoints, offsetProgress),
      };
    });
  }, [selectedRoute.id, ambientTick]);

  // Rotate through the 6 feature tags one by one in an infinite loop
  useEffect(() => {
    const timer = window.setInterval(() => {
      setFeatureStartIndex((prev) => (prev + 1) % 6);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const featureTags = useMemo(
    () => [
      {
        id: 'live-bus-tracking',
        title: 'Live Bus Tracking',
        subtitle: 'GPS updates along the route',
        icon: BusFront,
        iconStyle: 'bg-blue-50 text-blue-600 ring-1 ring-blue-200',
      },
      {
        id: 'real-time-notifications',
        title: 'Real-Time Notifications',
        subtitle: 'Instant alerts for families',
        icon: Bell,
        iconStyle: 'bg-amber-50 text-amber-600 ring-1 ring-amber-200',
      },
      {
        id: 'student-boarding-updates',
        title: 'Student Boarding Updates',
        subtitle: 'Verified pickup & drop-off',
        icon: Users,
        iconStyle: 'bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200',
      },
      {
        id: 'smart-journey-management',
        title: 'Smart Journey Management',
        subtitle: 'Organized stops & schedules',
        icon: Compass,
        iconStyle: 'bg-teal-50 text-teal-600 ring-1 ring-teal-200',
      },
      {
        id: 'secure-reliable-access',
        title: 'Secure & Reliable Access',
        subtitle: 'Role-verified driver portal',
        icon: ShieldCheck,
        iconStyle: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200',
      },
      {
        id: 'emergency-alerts',
        title: 'Emergency Alerts',
        subtitle: 'Immediate SOS dispatch',
        icon: AlertTriangle,
        iconStyle: 'bg-rose-50 text-rose-600 ring-1 ring-rose-200',
      },
    ],
    []
  );

  const visibleFeatureTags = useMemo(() => {
    return [0, 1, 2].map(
      (offset) => featureTags[(featureStartIndex + offset) % featureTags.length]
    );
  }, [featureTags, featureStartIndex]);

  return (
    <div className="relative mx-auto flex w-full max-w-[620px] items-center justify-center py-4 lg:ml-auto lg:mr-0 lg:translate-x-12 lg:justify-end xl:translate-x-20">
      {/* Subtle Radial Halo Behind Phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-end pr-16"
      >
        <div className="h-[440px] w-[440px] rounded-full bg-gradient-to-tr from-amber-100/65 via-amber-50/35 to-transparent blur-2xl" />
      </div>

      {/* Playful "Try the map!" Callout Label (Top-Left of Phone like Reference) */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="pointer-events-none absolute left-4 top-14 hidden flex-col items-end text-[#0F2942] sm:flex lg:left-16"
      >
        <span className="text-[14px] font-bold tracking-tight text-[#0F2942]">
          Try the map!
        </span>
        <span className="mt-0.5 text-[10.5px] font-medium text-slate-500">
          Tap any school icon
        </span>
      </motion.div>

      {/* Upright Slim/Tall iPhone Frame + Overlapping Right Tags */}
      <div className="relative flex items-center justify-center sm:pr-32 lg:pr-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative h-[565px] w-[282px] overflow-hidden rounded-[44px] border-[8px] border-[#0D1829] bg-[#F5F4EE] shadow-phone sm:h-[590px] sm:w-[294px]"
        >
          {/* Top Status Bar Overlay */}
          <div className="relative z-20 flex items-center justify-between px-5 pb-1 pt-2.5 text-[10.5px] font-semibold text-[#0F2942]">
            <span>7:38</span>
            <div className="h-4 w-16 rounded-full bg-[#0D1829]" />
            <div className="flex items-center gap-1 text-[#0F2942]">
              <Wifi className="h-3 w-3" />
              <span className="inline-block h-2.5 w-4 rounded-[3px] border border-[#0F2942] p-[1px]">
                <span className="block h-full w-full rounded-[1px] bg-[#0F2942]" />
              </span>
            </div>
          </div>

          {/* Floating Compact App Header Pill Inside Map */}
          <div className="relative z-20 mx-3 mt-1 flex items-center justify-between rounded-2xl border border-white/80 bg-white/90 px-2.5 py-2 shadow-sm backdrop-blur-md">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F8E7C0] text-[10px] font-extrabold text-[#9E6600]">
                NP
              </div>
              <div>
                <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400">
                  PARENT APP
                </p>
                <p className="text-[12px] font-bold leading-tight text-[#0F2942]">
                  Hi, Nadeesha
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[8.5px] font-bold text-emerald-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              <span>LIVE</span>
            </div>
          </div>

          {/* Full-Height Interactive Street Map */}
          <div className="absolute inset-0">
            {/* Soft Map Blocks & Road Grid */}
            <div className="grid h-full w-full grid-cols-4 grid-rows-6 gap-2.5 bg-[#FBFAF4] p-3 pt-20">
              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#E3EEE4]" />
              <div className="rounded-md bg-[#ECECE5]" />

              <div className="rounded-md bg-[#E3EEE4]" />
              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#ECECE5]" />

              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#E3EEE4]" />
              <div className="rounded-md bg-[#ECECE5]" />

              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#ECECE5]" />

              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#E3EEE4]" />
              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#ECECE5]" />

              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#ECECE5]" />
              <div className="rounded-md bg-[#ECECE5]" />
            </div>

            {/* Subtle Road Watermarks */}
            <span className="pointer-events-none absolute left-4 top-[175px] text-[7px] font-bold tracking-widest text-slate-400">
              TEMPLE RD
            </span>
            <span className="pointer-events-none absolute right-6 top-[270px] text-[7px] font-bold tracking-widest text-slate-400">
              PERADENIYA RD
            </span>

            {/* SVG Route Overlay (280 x 460 viewBox) */}
            <svg
              viewBox="0 0 280 460"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              {/* Faint dashed lines for unselected schools */}
              {SCHOOL_ROUTES.filter((r) => r.id !== selectedRoute.id).map((r) => (
                <path
                  key={r.id}
                  d={r.pathD}
                  stroke="#CBD5E1"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}

              {/* Active dark navy route from Home -> Selected School */}
              <motion.path
                key={selectedRoute.id}
                d={selectedRoute.pathD}
                stroke="#0F2942"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="620"
                initial={{ strokeDashoffset: 620 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
            </svg>

            {/* HOME Stop Pin */}
            <div
              style={{
                left: `${(HOME_POS.x / 280) * 100}%`,
                top: `${(HOME_POS.y / 460) * 100}%`,
              }}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              title="Home Pickup Stop"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0F2942] bg-white text-[#0F2942] shadow-md">
                <Home className="h-3.5 w-3.5" />
              </div>
              <span className="mt-0.5 block rounded bg-white/90 px-1 text-center text-[7px] font-extrabold text-[#0F2942] shadow-xs">
                HOME
              </span>
            </div>

            {/* Clickable School Pins */}
            {SCHOOL_ROUTES.map((route) => {
              const isSelected = route.id === selectedRoute.id;
              return (
                <motion.button
                  key={route.id}
                  type="button"
                  onClick={() => setSelectedSchoolId(route.id)}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.94 }}
                  style={{
                    left: `${(route.pin.x / 280) * 100}%`,
                    top: `${(route.pin.y / 460) * 100}%`,
                  }}
                  className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                  aria-label={`Select route to ${route.name}`}
                >
                  {isSelected && (
                    <span className="absolute inset-0 -m-1.5 animate-ping rounded-full bg-[#2563EB]/25" />
                  )}
                  <div
                    className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-md transition-colors ${
                      isSelected
                        ? 'border-[#0F2942] bg-[#0F2942] text-[#F5B731]'
                        : 'border-slate-400 bg-white text-[#0F2942] group-hover:border-[#9E6600] group-hover:text-[#9E6600]'
                    }`}
                  >
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <span
                    className={`mt-0.5 block whitespace-nowrap rounded px-1.5 py-0.5 text-[7px] font-bold shadow-xs ${
                      isSelected
                        ? 'bg-[#0F2942] text-white'
                        : 'bg-white/90 text-slate-600'
                    }`}
                  >
                    {route.shortName}
                  </span>
                </motion.button>
              );
            })}

            {/* Secondary Slowly Moving School Buses */}
            {secondaryBuses.map(({ route, pos }) => (
              <div
                key={`sec-bus-${route.id}`}
                style={{
                  left: `${(pos.x / 280) * 100}%`,
                  top: `${(pos.y / 460) * 100}%`,
                }}
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="flex h-5 w-6 items-center justify-center rounded-md bg-[#F5B731]/85 shadow-sm ring-1 ring-white">
                  <BusFront className="h-3 w-3 text-[#0F2942]" />
                </div>
              </div>
            ))}

            {/* Primary Bus Slowly Driving Home -> Selected School */}
            <div
              style={{
                left: `${(activeBusPos.x / 280) * 100}%`,
                top: `${(activeBusPos.y / 460) * 100}%`,
              }}
              className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="flex flex-col items-center">
                <div className="flex h-6 w-8 items-center justify-center rounded-lg bg-[#F5B731] shadow-md ring-2 ring-white">
                  <BusFront className="h-3.5 w-3.5 text-[#0F2942]" />
                </div>
                <span className="mt-0.5 rounded bg-[#0F2942] px-1 text-[6.5px] font-bold text-white shadow-xs">
                  {selectedRoute.busNumber}
                </span>
              </div>
            </div>
          </div>

          {/* Floating Map Hint Pill + Bottom Route Card Inside Phone */}
          <div className="absolute bottom-3 left-3 right-3 z-20 space-y-2">
            <div className="flex justify-end">
              <div className="inline-flex items-center gap-1 rounded-full bg-slate-800/75 px-2.5 py-1 text-[8.5px] font-medium text-white backdrop-blur-sm">
                <MousePointerClick className="h-2.5 w-2.5" />
                <span>Tap schools for routes</span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white/95 p-3 shadow-lg backdrop-blur-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedRoute.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FEF6E4] text-[#9E6600]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[11.5px] font-bold leading-tight text-[#0F2942]">
                        {selectedRoute.name}
                      </p>
                      <p className="text-[9px] text-slate-500">
                        Aarav · {selectedRoute.busNumber}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg bg-[#FEF6E4] px-2 py-1 text-[8.5px] font-bold text-[#9E6600]">
                    {selectedRoute.etaLabel.replace(' from school', '')}
                  </span>
                </motion.div>
              </AnimatePresence>

              {/* Home -> School Live Progress Bar */}
              <div className="mt-2.5">
                <div className="mb-1 flex items-center justify-between text-[7.5px] font-bold uppercase tracking-wider text-slate-400">
                  <span>Home</span>
                  <span>School</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    style={{ width: `${Math.max(8, Math.round(clampedProgress * 100))}%` }}
                    className="h-full rounded-full bg-[#0F2942]"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3 Rotating Feature Tags on Right Side (Loops Through 6 Features One by One) */}
        <div className="absolute -right-2 top-[110px] z-30 hidden flex-col gap-3 sm:right-0 sm:flex">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleFeatureTags.map((tag) => {
              const Icon = tag.icon;
              return (
                <motion.div
                  key={tag.id}
                  layout
                  initial={{ opacity: 0, x: 34, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 24, y: -12, scale: 0.94 }}
                  transition={{
                    layout: { type: 'spring', stiffness: 280, damping: 26 },
                    opacity: { duration: 0.35, ease: 'easeOut' },
                    x: { type: 'spring', stiffness: 260, damping: 24 },
                    y: { duration: 0.35, ease: 'easeOut' },
                    scale: { duration: 0.3, ease: 'easeOut' },
                  }}
                  whileHover={{ x: -4, scale: 1.02 }}
                  className="flex w-[224px] items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_12px_30px_rgba(15,41,66,0.10)]"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${tag.iconStyle}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-bold leading-tight text-[#0F2942]">
                      {tag.title}
                    </p>
                    <p className="mt-0.5 truncate text-[10.5px] text-slate-500">
                      {tag.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
