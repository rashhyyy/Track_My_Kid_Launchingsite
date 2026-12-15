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
import { Bell, History, Home, MapPin, User } from 'lucide-react';

import homeScreenImg from '@/assets/parent-screens/home.jpg';
import trackScreenImg from '@/assets/parent-screens/track.jpg';
import historyScreenImg from '@/assets/parent-screens/history.jpg';
import alertScreenImg from '@/assets/parent-screens/alert.jpg';
import profileScreenImg from '@/assets/parent-screens/profile.jpg';

type ScreenId = 'home' | 'track' | 'history' | 'alert' | 'profile';

interface ScreenItem {
  id: ScreenId;
  eyebrow: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: typeof Home;
}

const screenItems: ScreenItem[] = [
  {
    id: 'home',
    eyebrow: 'DAILY OVERVIEW',
    heading: "Your child's journey at a glance",
    description:
      "A quick overview of your child's information, today's journey status and the latest transportation updates.",
    image: homeScreenImg,
    imageAlt: 'Parent App Home screen showing daily overview and journey status',
    icon: Home,
  },
  {
    id: 'track',
    eyebrow: 'DURING A JOURNEY',
    heading: 'Live bus tracking',
    description:
      "Follow the bus location, view its route and stay informed about your child's ongoing school journey.",
    image: trackScreenImg,
    imageAlt: 'Parent App Track screen showing live bus map and route progress',
    icon: MapPin,
  },
  {
    id: 'history',
    eyebrow: 'AFTER A JOURNEY',
    heading: 'Journey history',
    description:
      'Review completed journeys, boarding and drop-off times, and previous transportation records.',
    image: historyScreenImg,
    imageAlt: 'Parent App History screen showing past school journeys',
    icon: History,
  },
  {
    id: 'alert',
    eyebrow: 'REAL-TIME UPDATES',
    heading: 'Important notifications',
    description:
      'Receive boarding confirmations, drop-off updates, journey notifications and important emergency alerts.',
    image: alertScreenImg,
    imageAlt: 'Parent App Alerts screen showing boarding and delay notifications',
    icon: Bell,
  },
  {
    id: 'profile',
    eyebrow: 'ACCOUNT MANAGEMENT',
    heading: 'Your personal space',
    description:
      'View and update your profile information and manage your account settings in one place.',
    image: profileScreenImg,
    imageAlt: 'Parent App Profile screen showing parent account and settings',
    icon: User,
  },
];

const PREMIUM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ParentScreenGallerySection() {
  const shouldReduceMotion = useReducedMotion();
  const [{ activeId, direction }, setSelection] = useState<{
    activeId: ScreenId;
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
    screenItems.find((item) => item.id === activeId) ?? screenItems[0];

  const handleSelectScreen = (nextId: ScreenId) => {
    if (nextId === activeId) return;
    const currentIndex = screenItems.findIndex((item) => item.id === activeId);
    const nextIndex = screenItems.findIndex((item) => item.id === nextId);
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
  }, [activeId, direction, shouldReduceMotion, phoneTiltScope, animatePhoneTilt]);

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
              A look at the experience.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
              Explore the five key screens a parent uses across every school
              journey.
            </p>
          </motion.div>

          {/* Interactive Phone + 5 Screen Cards */}
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: 3D Perspective Smartphone Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: PREMIUM_EASE }}
              style={{ perspective: 1100 }}
              onMouseMove={handlePhonePointerMove}
              onMouseLeave={handlePhonePointerLeave}
              className="relative flex flex-col items-center lg:col-span-5"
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

              {/* Subtle Preload of all 5 screens for instant transitions */}
              <div className="hidden" aria-hidden="true">
                {screenItems.map((item) => (
                  <img key={item.id} src={item.image} alt="" />
                ))}
              </div>
            </motion.div>

            {/* Right Column: Five Interactive Cards */}
            <div
              role="tablist"
              aria-label="Parent App screens"
              className="space-y-3 lg:col-span-7"
            >
              {screenItems.map((card, index) => {
                const Icon = card.icon;
                const isSelected = activeId === card.id;

                return (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.38,
                      delay: index * 0.05,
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
                      whileTap={
                        shouldReduceMotion ? undefined : { scale: 0.992 }
                      }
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
                          layoutId="parentScreenActiveHighlight"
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
                          layoutId="parentScreenActiveBar"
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
                          <span
                            className={`block text-[10.5px] font-bold uppercase tracking-[0.14em] transition-colors duration-200 ${
                              isSelected
                                ? 'text-[#9E6600]'
                                : 'text-slate-400 group-hover:text-[#9E6600]/80'
                            }`}
                          >
                            {card.eyebrow}
                          </span>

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
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
