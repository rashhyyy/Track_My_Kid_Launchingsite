import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useAnimate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  AlertTriangle,
  Bell,
  ClipboardList,
  Clock,
  Home,
  LocateFixed,
  Route,
  User,
  Users,
} from 'lucide-react';

import homeImg from '@/assets/driver-screens/home.jpg';
import tripsImg from '@/assets/driver-screens/trips.jpg';
import studentsImg from '@/assets/driver-screens/students.jpg';
import alertsImg from '@/assets/driver-screens/alerts.png';
import profileImg from '@/assets/driver-screens/profile.jpg';
import viewRouteImg from '@/assets/driver-screens/view-route.jpg';
import gpsStatusImg from '@/assets/driver-screens/gps-status.jpg';
import reportImg from '@/assets/driver-screens/report.jpg';
import emergencyImg from '@/assets/driver-screens/emergency.jpg';

type DriverScreenId =
  | 'home'
  | 'trips'
  | 'students'
  | 'alerts'
  | 'profile'
  | 'view-route'
  | 'gps-status'
  | 'report'
  | 'emergency';

interface DriverScreenItem {
  id: DriverScreenId;
  group: 'main' | 'quick-action';
  eyebrow: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: typeof Home;
}

const driverScreenItems: DriverScreenItem[] = [
  {
    id: 'home',
    group: 'main',
    eyebrow: 'DAILY OVERVIEW',
    heading: 'Your journey at a glance',
    description:
      'View your daily transportation overview, assigned bus information, journey status and quick access to essential driver actions.',
    image: homeImg,
    imageAlt: 'Driver App Home screen showing daily overview and quick actions',
    icon: Home,
  },
  {
    id: 'trips',
    group: 'main',
    eyebrow: 'JOURNEY MANAGEMENT',
    heading: 'Manage your daily trips',
    description:
      'Access your assigned trips, check journey details, follow your route and manage each transportation journey.',
    image: tripsImg,
    imageAlt: 'Driver App Trips screen showing today and upcoming assigned trips',
    icon: ClipboardList,
  },
  {
    id: 'students',
    group: 'main',
    eyebrow: 'STUDENT MANAGEMENT',
    heading: 'Every student accounted for',
    description:
      'View assigned student information and manage boarding and drop-off confirmations throughout the journey.',
    image: studentsImg,
    imageAlt: 'Driver App Students screen showing boarding status and student list',
    icon: Users,
  },
  {
    id: 'alerts',
    group: 'main',
    eyebrow: 'IMPORTANT UPDATES',
    heading: 'Stay informed and responsive',
    description:
      'View important notifications, transportation updates and emergency alerts to stay aware of situations that require attention.',
    image: alertsImg,
    imageAlt: 'Driver App Alerts screen showing operational notifications',
    icon: Bell,
  },
  {
    id: 'profile',
    group: 'main',
    eyebrow: 'ACCOUNT MANAGEMENT',
    heading: 'Your driver profile',
    description:
      'View and update your personal information and manage your account settings.',
    image: profileImg,
    imageAlt: 'Driver App Profile screen showing driver account and settings',
    icon: User,
  },
  {
    id: 'view-route',
    group: 'quick-action',
    eyebrow: 'ROUTE INFORMATION',
    heading: 'Know your assigned route',
    description:
      'View your assigned transportation route, check route details and access the information needed to manage your daily journey.',
    image: viewRouteImg,
    imageAlt: 'Driver App Route and stops screen opened from Home quick actions',
    icon: Route,
  },
  {
    id: 'gps-status',
    group: 'quick-action',
    eyebrow: 'LIVE LOCATION',
    heading: 'Keep your location connected',
    description:
      'Check your GPS connection status and ensure the bus location can be shared for real-time journey tracking.',
    image: gpsStatusImg,
    imageAlt: 'Driver App GPS status screen opened from Home quick actions',
    icon: LocateFixed,
  },
  {
    id: 'report',
    group: 'quick-action',
    eyebrow: 'REPORT MANAGEMENT',
    heading: 'Keep journey records updated',
    description:
      'Access the reporting screen to review and manage relevant transportation reports and journey information.',
    image: reportImg,
    imageAlt: 'Driver App Report delay screen opened from Home quick actions',
    icon: Clock,
  },
  {
    id: 'emergency',
    group: 'quick-action',
    eyebrow: 'EMERGENCY MANAGEMENT',
    heading: 'Respond when it matters',
    description:
      'Access the emergency interface to view and manage emergency-related information and take the appropriate available actions.',
    image: emergencyImg,
    imageAlt: 'Driver App Safety and emergency screen opened from Home quick actions',
    icon: AlertTriangle,
  },
];

const mainScreenItems = driverScreenItems.filter(
  (item) => item.group === 'main',
);
const quickActionScreenItems = driverScreenItems.filter(
  (item) => item.group === 'quick-action',
);

const PREMIUM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function DriverScreenGallerySection() {
  const shouldReduceMotion = useReducedMotion();
  const [{ activeId, direction }, setSelection] = useState<{
    activeId: DriverScreenId;
    direction: number;
  }>({ activeId: 'home', direction: 1 });

  const hasMountedRef = useRef(false);
  const [phoneTiltScope, animatePhoneTilt] = useAnimate<HTMLDivElement>();

  const pointerRotateX = useMotionValue(0);
  const pointerRotateY = useMotionValue(0);
  const smoothPointerRotateX = useSpring(pointerRotateX, {
    stiffness: 170,
    damping: 22,
  });
  const smoothPointerRotateY = useSpring(pointerRotateY, {
    stiffness: 170,
    damping: 22,
  });

  const activeScreen =
    driverScreenItems.find((item) => item.id === activeId) ??
    driverScreenItems[0];

  const handleSelectScreen = (nextId: DriverScreenId) => {
    if (nextId === activeId) return;
    const currentIndex = driverScreenItems.findIndex(
      (item) => item.id === activeId,
    );
    const nextIndex = driverScreenItems.findIndex((item) => item.id === nextId);
    setSelection({
      activeId: nextId,
      direction: nextIndex >= currentIndex ? 1 : -1,
    });
  };

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (shouldReduceMotion || !phoneTiltScope.current) return;

    animatePhoneTilt(
      phoneTiltScope.current,
      {
        rotateY: [0, direction * 8, 0],
        rotateX: [0, 2.5, 0],
        scale: [1, 1.016, 1],
      },
      { duration: 0.52, ease: PREMIUM_EASE },
    );
  }, [
    activeId,
    direction,
    shouldReduceMotion,
    phoneTiltScope,
    animatePhoneTilt,
  ]);

  const handlePhonePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    pointerRotateY.set(relX * 9);
    pointerRotateX.set(relY * -7);
  };

  const handlePhonePointerLeave = () => {
    pointerRotateX.set(0);
    pointerRotateY.set(0);
  };

  const screenVariants = {
    enter: (dir: number) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir * 32, scale: 0.96 },
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir: number) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir * -32, scale: 0.96 },
  };

  const renderCardGroup = (
    items: DriverScreenItem[],
    indexOffset: number,
  ) => (
    <div className="space-y-3">
      {items.map((card, localIndex) => {
        const Icon = card.icon;
        const isSelected = activeId === card.id;
        const index = indexOffset + localIndex;

        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.38,
              delay: Math.min(index * 0.04, 0.24),
              ease: PREMIUM_EASE,
            }}
          >
            <motion.button
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectScreen(card.id)}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      x: isSelected ? 6 : 0,
                      scale: isSelected ? 1.012 : 1,
                    }
              }
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      x: isSelected ? 6 : 5,
                      y: -2,
                      scale: isSelected ? 1.014 : 1.008,
                    }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.992 }}
              transition={{
                x: { type: 'spring', stiffness: 320, damping: 26 },
                y: { type: 'spring', stiffness: 360, damping: 24 },
                scale: { type: 'spring', stiffness: 320, damping: 26 },
              }}
              className={`group relative w-full overflow-hidden rounded-2xl border p-4 text-left transition-shadow duration-300 sm:p-5 ${
                isSelected
                  ? 'border-transparent shadow-[0_14px_30px_-10px_rgba(217,155,22,0.22)]'
                  : 'border-slate-200/80 bg-white hover:border-[#F2DFB6] hover:bg-[#FFFDF7] hover:shadow-[0_10px_24px_-12px_rgba(15,41,66,0.12)]'
              }`}
            >
              {/* Smooth Gliding Active Card Highlight */}
              {isSelected && (
                <motion.div
                  layoutId="driverScreenActiveHighlight"
                  transition={{
                    type: 'spring',
                    stiffness: 350,
                    damping: 32,
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl border border-[#F2D184] bg-[#FEF4D8]"
                />
              )}

              {/* Left Animated Active Accent Bar */}
              {isSelected && (
                <motion.span
                  layoutId="driverScreenActiveBar"
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 30,
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-0 top-3 z-10 w-1 rounded-r-full bg-[#D99B16]"
                />
              )}

              <div className="relative z-10 flex items-start gap-3.5">
                <motion.span
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { scale: isSelected ? 1.08 : 1 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 360,
                    damping: 22,
                  }}
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#D99B16] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-500 group-hover:bg-[#FFF1CC] group-hover:text-[#B87B0A]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </motion.span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-[10.5px] font-bold uppercase tracking-[0.14em] transition-colors duration-200 ${
                        isSelected
                          ? 'text-[#9E6600]'
                          : 'text-slate-400 group-hover:text-[#9E6600]/80'
                      }`}
                    >
                      {card.eyebrow}
                    </span>

                    {card.group === 'quick-action' && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9.5px] font-semibold transition-colors duration-200 ${
                          isSelected
                            ? 'bg-[#F5E0AC] text-[#8C5B00]'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        Home Quick Action
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1 text-[16.5px] font-extrabold tracking-tight text-[#081F36] sm:text-[17.5px]">
                    {card.heading}
                  </h3>

                  <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </div>
              </div>
            </motion.button>
          </motion.div>
        );
      })}
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Centered Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: PREMIUM_EASE }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E2] px-3.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
                Screen Gallery
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
              A journey in progress, and its record.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
              Explore the five core driver screens and four Home quick-action
              tools built for daily operations.
            </p>
          </motion.div>

          {/* Interactive Sticky 3D Phone + 9 Interactive Cards */}
          <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: 3D Perspective Smartphone Mockup (sticks beside the 9 cards on desktop) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: PREMIUM_EASE }}
              style={{ perspective: 1100 }}
              onMouseMove={handlePhonePointerMove}
              onMouseLeave={handlePhonePointerLeave}
              className="relative flex flex-col items-center lg:sticky lg:top-24 lg:col-span-5"
            >
              {/* Soft Ambient Radial Aura Behind Phone */}
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: [1, 1.06, 1], opacity: [0.45, 0.7, 0.45] }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute top-1/2 -z-0 h-72 w-72 -translate-y-1/2 rounded-full bg-[#F5DCA2]/35 blur-3xl"
              />

              {/* Subtle Floating Motion Wrapper */}
              <motion.div
                animate={
                  shouldReduceMotion ? undefined : { y: [0, -6, 0] }
                }
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={
                  shouldReduceMotion
                    ? undefined
                    : {
                        rotateX: smoothPointerRotateX,
                        rotateY: smoothPointerRotateY,
                        transformStyle: 'preserve-3d',
                      }
                }
                className="relative z-10"
              >
                {/* Coordinated 3D Impulse Wrapper for Screen Transitions */}
                <div
                  ref={phoneTiltScope}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="relative w-[278px] overflow-hidden rounded-[44px] border-[8px] border-[#0D1829] bg-white shadow-phone sm:w-[292px]">
                    {/* Subtle Center Punch-Hole Camera Dot in empty status bar center */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-2 z-30 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#0D1829]"
                    />

                    {/* Exact 460x1024 screen canvas so full app UI & bottom tabs stay visible */}
                    <div className="relative aspect-[460/1024] w-full overflow-hidden bg-white">
                      <AnimatePresence mode="wait" custom={direction}>
                        <motion.img
                          key={activeScreen.id}
                          custom={direction}
                          variants={screenVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{
                            duration: shouldReduceMotion ? 0.15 : 0.32,
                            ease: PREMIUM_EASE,
                          }}
                          src={activeScreen.image}
                          alt={activeScreen.imageAlt}
                          className="h-full w-full select-none object-cover object-top will-change-transform"
                          draggable={false}
                        />
                      </AnimatePresence>

                      {/* Subtle Screen Glass Glint Sweep on Screen Switch */}
                      {!shouldReduceMotion && (
                        <motion.div
                          key={`glint-${activeScreen.id}`}
                          aria-hidden="true"
                          initial={{ x: '-120%', opacity: 0 }}
                          animate={{ x: '160%', opacity: [0, 0.24, 0] }}
                          transition={{ duration: 0.65, ease: PREMIUM_EASE }}
                          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Ambient Ground Shadow synchronized with float */}
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scaleX: [1, 0.92, 1], opacity: [0.35, 0.22, 0.35] }
                }
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mt-4 h-4 w-48 rounded-full bg-[#0D1829]/15 blur-md"
              />

              {/* Preload all 9 screens for zero-flicker instant transitions */}
              <div className="hidden" aria-hidden="true">
                {driverScreenItems.map((item) => (
                  <img key={item.id} src={item.image} alt="" />
                ))}
              </div>
            </motion.div>

            {/* Right Column: Nine Interactive Cards grouped into Main Navigation & Home Quick Actions */}
            <div
              role="tablist"
              aria-label="Driver App screens"
              className="space-y-8 lg:col-span-7"
            >
              {/* Group 1: Main Bottom Navigation Screens */}
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#081F36]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0F2942]" />
                    Main Bottom Navigation Screens
                  </span>
                  <span className="text-[11.5px] font-medium text-slate-400">
                    5 core app tabs
                  </span>
                </div>
                {renderCardGroup(mainScreenItems, 0)}
              </div>

              {/* Group 2: Home Screen Quick Actions */}
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-1 pt-6">
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5B00]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
                    Home Screen Quick Actions
                  </span>
                  <span className="text-[11.5px] font-medium text-slate-500">
                    Accessed directly from the Home screen
                  </span>
                </div>
                {renderCardGroup(quickActionScreenItems, mainScreenItems.length)}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
