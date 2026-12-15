import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BusFront, MapPin } from 'lucide-react';

interface PreloaderProps {
  onComplete: () => void;
}

const JOURNEY_PATH =
  'M 80 112 C 190 175, 290 165, 400 112 S 610 50, 720 112';
const DRIVE_DURATION_MS = 2700;
const CELEBRATE_PAUSE_MS = 320;

interface BusTransformState {
  x: number;
  y: number;
  angle: number;
  bounceY: number;
  radarScale: number;
  progress: number;
  trailPoints: Array<{ x: number; y: number; r: number; opacity: number }>;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const pathRef = useRef<SVGPathElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [totalLength, setTotalLength] = useState(680);
  const [arrived, setArrived] = useState(false);

  const [busState, setBusState] = useState<BusTransformState>({
    x: 80,
    y: 112,
    angle: 20,
    bounceY: 0,
    radarScale: 1,
    progress: 0,
    trailPoints: [],
  });

  // Lock background page scroll cleanly while preloader is visible
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;

    const measuredLength = pathEl.getTotalLength();
    setTotalLength(measuredLength);

    if (shouldReduceMotion) {
      const endPt = pathEl.getPointAtLength(measuredLength);
      setBusState({
        x: endPt.x,
        y: endPt.y,
        angle: 0,
        bounceY: 0,
        radarScale: 1,
        progress: 1,
        trailPoints: [],
      });
      setArrived(true);
      const timer = window.setTimeout(() => setIsVisible(false), 450);
      return () => window.clearTimeout(timer);
    }

    let frameId = 0;
    let pauseTimer: number | null = null;
    const startTime = performance.now();

    const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / DRIVE_DURATION_MS);
      const easedT = easeInOutSine(rawT);

      const currentDist = easedT * measuredLength;
      const point = pathEl.getPointAtLength(currentDist);

      // Compute road tangent angle from small delta around current position
      const delta = 2;
      const pBefore = pathEl.getPointAtLength(Math.max(0, currentDist - delta));
      const pAfter = pathEl.getPointAtLength(
        Math.min(measuredLength, currentDist + delta),
      );
      const angle =
        (Math.atan2(pAfter.y - pBefore.y, pAfter.x - pBefore.x) * 180) /
        Math.PI;

      // Subtle friendly engine bounce & radar pulse while moving
      const bounceY = rawT < 1 ? Math.sin(elapsed * 0.028) * 1.4 : 0;
      const radarScale = 1 + Math.sin(elapsed * 0.009) * 0.08;

      // Trailing gold sparkles behind the bus along the S-curve
      const trailOffsets = [0.055, 0.095, 0.14, 0.19];
      const trailPoints = trailOffsets
        .map((offset, idx) => {
          const tDist = (easedT - offset) * measuredLength;
          if (tDist <= 4) return null;
          const pt = pathEl.getPointAtLength(tDist);
          return {
            x: pt.x,
            y: pt.y + (idx % 2 === 0 ? 4 : -3),
            r: Math.max(1.8, 3.6 - idx * 0.55),
            opacity: Math.max(0.25, 0.85 - idx * 0.18),
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);

      setBusState({
        x: point.x,
        y: point.y,
        angle,
        bounceY,
        radarScale,
        progress: easedT,
        trailPoints,
      });

      if (rawT < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setArrived(true);
        pauseTimer = window.setTimeout(() => {
          setIsVisible(false);
        }, CELEBRATE_PAUSE_MS);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      if (pauseTimer !== null) {
        window.clearTimeout(pauseTimer);
      }
    };
  }, [shouldReduceMotion]);

  const percent = Math.min(100, Math.round(busState.progress * 100));
  const dashOffset = Math.max(0, totalLength * (1 - busState.progress));

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Track My Kid website"
          initial={{ opacity: 1, scale: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  opacity: 0,
                  scale: 1.03,
                  transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                }
          }
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#FDFBF7] px-5 select-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(15, 41, 66, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 41, 66, 0.04) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        >
          {/* Soft Warm Ambient Radial Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F59E0B]/10 blur-3xl"
          />

          <div className="relative flex w-full max-w-3xl flex-col items-center">
            {/* Top Brand Header */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="flex items-center gap-3.5"
            >
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F2942] text-white shadow-[0_10px_24px_-6px_rgba(15,41,66,0.45)] sm:h-14 sm:w-14">
                <BusFront className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.2} />
                <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[#F59E0B] ring-2 ring-[#FDFBF7]" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-[#0F2942] drop-shadow-[0_2px_0_rgba(245,158,11,0.38)] sm:text-3xl">
                Track My Kid
              </span>
            </motion.div>

            {/* Center S-Curve SVG Journey Animation */}
            <div className="relative mt-6 w-full sm:mt-8">
              <svg
                viewBox="0 0 800 220"
                className="h-auto w-full overflow-visible"
                aria-hidden="true"
              >
                {/* Untraveled Dashed Path */}
                <path
                  d={JOURNEY_PATH}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="3"
                  strokeDasharray="7 7"
                  strokeLinecap="round"
                  opacity="0.75"
                />

                {/* Dynamically Filled Traveled Navy Path */}
                <path
                  ref={pathRef}
                  d={JOURNEY_PATH}
                  fill="none"
                  stroke="#0F2942"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={totalLength}
                  strokeDashoffset={dashOffset}
                />

                {/* Trailing Gold Sparkle Dots behind Bus */}
                {busState.trailPoints.map((pt, index) => (
                  <circle
                    key={index}
                    cx={pt.x}
                    cy={pt.y}
                    r={pt.r}
                    fill="#F59E0B"
                    opacity={pt.opacity}
                  />
                ))}

                {/* Ambient Tiny Decorative Sparkles */}
                <circle cx="155" cy="95" r="2" fill="#FBBF24" opacity="0.55" />
                <circle cx="330" cy="80" r="2.2" fill="#F59E0B" opacity="0.45" />
                <circle cx="625" cy="145" r="2" fill="#FBBF24" opacity="0.5" />

                {/* Left Origin Home Pin */}
                <g transform="translate(80, 112)">
                  <circle r="11" fill="#0F2942" opacity="0.12" />
                  <circle r="7.5" fill="#0F2942" />
                  <circle r="3.5" fill="#F59E0B" />
                </g>

                {/* Right End School Building + Gold Location Pin */}
                <g transform="translate(720, 112)">
                  {/* Celebratory Pulse on Arrival */}
                  {arrived && !shouldReduceMotion && (
                    <motion.circle
                      cx="0"
                      cy="-26"
                      r="14"
                      fill="#F59E0B"
                      initial={{ scale: 0.7, opacity: 0.55 }}
                      animate={{ scale: 2.1, opacity: 0 }}
                      transition={{ duration: 0.55, ease: 'easeOut' }}
                    />
                  )}

                  {/* Minimal Vector School Building */}
                  <g transform="translate(-22, -10)">
                    {/* Main wings */}
                    <rect
                      x="2"
                      y="10"
                      width="40"
                      height="18"
                      rx="2"
                      fill="#FFF8E6"
                      stroke="#0F2942"
                      strokeWidth="1.8"
                    />
                    {/* Center gable */}
                    <polygon
                      points="12,10 22,1 32,10"
                      fill="#FBBF24"
                      stroke="#0F2942"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <rect
                      x="13"
                      y="10"
                      width="18"
                      height="18"
                      fill="#FFFDF7"
                      stroke="#0F2942"
                      strokeWidth="1.6"
                    />
                    {/* School clock */}
                    <circle
                      cx="22"
                      cy="14.5"
                      r="3"
                      fill="#FDE68A"
                      stroke="#0F2942"
                      strokeWidth="1.2"
                    />
                    {/* Front Door */}
                    <rect
                      x="19.5"
                      y="20"
                      width="5"
                      height="8"
                      rx="0.8"
                      fill="#0F2942"
                    />
                    {/* Side windows */}
                    <rect x="5" y="14" width="4" height="4" rx="0.5" fill="#94A3B8" />
                    <rect x="5" y="20" width="4" height="4" rx="0.5" fill="#94A3B8" />
                    <rect x="35" y="14" width="4" height="4" rx="0.5" fill="#94A3B8" />
                    <rect x="35" y="20" width="4" height="4" rx="0.5" fill="#94A3B8" />
                    {/* Small Flagpole */}
                    <line
                      x1="22"
                      y1="1"
                      x2="22"
                      y2="-5"
                      stroke="#0F2942"
                      strokeWidth="1.4"
                    />
                    <polygon points="22,-5 28,-3 22,-1" fill="#F59E0B" />
                  </g>

                  {/* Gold Location Pin Floating Above School */}
                  <motion.g
                    animate={
                      arrived && !shouldReduceMotion
                        ? { y: [0, -5, 0], scale: [1, 1.15, 1] }
                        : { y: [0, -2, 0] }
                    }
                    transition={
                      arrived
                        ? { duration: 0.35, ease: 'easeOut' }
                        : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                    }
                  >
                    <g transform="translate(0, -34)">
                      <path
                        d="M 0 14 C -6 7 -9 2.5 -9 -2.5 A 9 9 0 1 1 9 -2.5 C 9 2.5 6 7 0 14 Z"
                        fill="#F59E0B"
                        stroke="#0F2942"
                        strokeWidth="1.8"
                      />
                      <circle cx="0" cy="-2.5" r="3.2" fill="#FFFDF7" />
                    </g>
                  </motion.g>
                </g>

                {/* Cute Moving 2D Vector Yellow School Bus with Auto-Orient Rotation */}
                <g
                  transform={`translate(${busState.x}, ${busState.y}) rotate(${busState.angle})`}
                >
                  {/* Soft Pulsing GPS Radar Rings Radiating Behind Bus */}
                  <g
                    transform={`translate(0, -14) scale(${busState.radarScale})`}
                  >
                    <circle r="38" fill="rgba(245, 158, 11, 0.08)" />
                    <circle
                      r="29"
                      fill="none"
                      stroke="rgba(245, 158, 11, 0.25)"
                      strokeWidth="1.6"
                    />
                    <circle
                      r="44"
                      fill="none"
                      stroke="rgba(245, 158, 11, 0.16)"
                      strokeWidth="1.2"
                    />
                  </g>

                  {/* Bus Body with Subtle Bounce */}
                  <g transform={`translate(-34, ${-33 + busState.bounceY})`}>
                    {/* Tiny sparkle near front roof */}
                    <path
                      d="M 52 -7 L 53.5 -3.5 L 57 -2 L 53.5 -0.5 L 52 3 L 50.5 -0.5 L 47 -2 L 50.5 -3.5 Z"
                      fill="#FBBF24"
                    />

                    {/* Main Bus Shell */}
                    <path
                      d="M 4 8 Q 4 3 10 3 L 50 3 Q 55 3 57 9 L 60 15 L 65 16 Q 68 17 68 21 L 68 27 Q 68 29 65 29 L 6 29 Q 3 29 3 26 Z"
                      fill="#FBBF24"
                      stroke="#0F2942"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />

                    {/* Lower Amber Trim Stripe */}
                    <rect
                      x="5"
                      y="21.5"
                      width="61"
                      height="3"
                      fill="#F59E0B"
                    />

                    {/* Passenger Windows */}
                    {[8, 17, 26, 35].map((wx) => (
                      <rect
                        key={wx}
                        x={wx}
                        y="7.5"
                        width="7"
                        height="8"
                        rx="1.5"
                        fill="#EFF6FF"
                        stroke="#0F2942"
                        strokeWidth="1.4"
                      />
                    ))}

                    {/* Folding Entry Door */}
                    <rect
                      x="44.5"
                      y="7.5"
                      width="6"
                      height="16.5"
                      rx="1.2"
                      fill="#FEF3C7"
                      stroke="#0F2942"
                      strokeWidth="1.4"
                    />
                    <line
                      x1="47.5"
                      y1="7.5"
                      x2="47.5"
                      y2="24"
                      stroke="#0F2942"
                      strokeWidth="1"
                    />

                    {/* Front Windshield */}
                    <path
                      d="M 53 7.5 L 55.5 7.5 L 58.5 15 L 53 15 Z"
                      fill="#DBEAFE"
                      stroke="#0F2942"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />

                    {/* Grille Lines & Headlight */}
                    <rect
                      x="64.5"
                      y="20"
                      width="3.2"
                      height="3.5"
                      rx="1"
                      fill="#FEF08A"
                      stroke="#0F2942"
                      strokeWidth="1"
                    />

                    {/* Wheels */}
                    <circle
                      cx="18"
                      cy="29"
                      r="5.2"
                      fill="#0F2942"
                      stroke="#FDFBF7"
                      strokeWidth="1.2"
                    />
                    <circle cx="18" cy="29" r="2.2" fill="#94A3B8" />

                    <circle
                      cx="54"
                      cy="29"
                      r="5.2"
                      fill="#0F2942"
                      stroke="#FDFBF7"
                      strokeWidth="1.2"
                    />
                    <circle cx="54" cy="29" r="2.2" fill="#94A3B8" />
                  </g>
                </g>
              </svg>
            </div>

            {/* Bottom Synchronized Pill Progress Bar & Status Text */}
            <div className="mt-4 flex w-full max-w-xs flex-col items-center sm:mt-6 sm:max-w-sm">
              <div className="relative h-6 w-full overflow-hidden rounded-full bg-[#0F2942] p-0.5 shadow-inner ring-1 ring-[#0F2942]/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] transition-[width] duration-75 ease-linear"
                  style={{ width: `${Math.max(8, percent)}%` }}
                />
                <span
                  className={`pointer-events-none absolute inset-0 flex items-center justify-center text-[11px] font-extrabold tracking-wide transition-colors duration-150 ${
                    percent > 54 ? 'text-[#0F2942]' : 'text-white'
                  }`}
                >
                  {percent}%
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-[#0F2942]">
                <MapPin
                  className={`h-4 w-4 ${
                    arrived ? 'text-[#F59E0B]' : 'text-[#0F2942]'
                  }`}
                />
                <span>
                  {arrived
                    ? 'Arrived safely!'
                    : 'Tracking school bus journey...'}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
