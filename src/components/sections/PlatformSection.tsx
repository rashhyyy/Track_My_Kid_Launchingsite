import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Compass, Users } from 'lucide-react';
import {
  SocialComingSoonButtons,
  SocialComingSoonToast,
} from '@/components/social/SocialComingSoonToast';

const platformApps = [
  {
    id: 'parent-app',
    badge: 'FOR FAMILIES',
    title: 'Parent Mobile App',
    description:
      "A mobile application that helps parents stay informed about their children’s school transportation journeys.",
    bullets: [
      'Live bus tracking',
      'Boarding & drop-off updates',
      'Journey history',
    ],
    icon: Users,
    isPrimary: true,
    targetHref: '#how-it-works',
  },
  {
    id: 'driver-app',
    badge: 'FOR THE VEHICLE',
    title: 'Driver & Attendant Mobile App',
    description:
      'A mobile application that helps drivers and attendants manage assigned journeys, access student information, and confirm boarding and drop-off activities.',
    bullets: [
      'Assigned journey details',
      'Student confirmation',
      'Location sharing & alerts',
    ],
    icon: Compass,
    isPrimary: false,
    targetHref: '#features',
  },
];

export function PlatformSection() {
  const [socialToastOpen, setSocialToastOpen] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const handleOpenSocialToast = () => {
    setSocialToastOpen(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setSocialToastOpen(false);
      toastTimerRef.current = null;
    }, 4200);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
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
              The Platform
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#081F36] sm:text-4xl lg:text-[42px]">
            One Connected Experience for
            <br className="hidden sm:inline" /> School Transportation.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
            Track My Kid is designed to make school transportation more organised
            and transparent by connecting parents with drivers and attendants
            through dedicated mobile applications.
          </p>
        </motion.div>

        {/* Two Connected App Cards */}
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {platformApps.map((app, index) => {
            const Icon = app.icon;
            return (
              <div key={app.id} className="flex flex-col">
                <motion.article
                  id={app.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.99 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    opacity: {
                      duration: 0.45,
                      delay: index * 0.1,
                      ease: 'easeOut',
                    },
                    y: { type: 'spring', stiffness: 340, damping: 22 },
                    scale: { type: 'spring', stiffness: 340, damping: 22 },
                  }}
                  className={`group flex flex-1 flex-col justify-between rounded-2xl bg-white p-7 transition-[border-color,box-shadow] duration-200 hover:shadow-[0_22px_45px_-12px_rgba(15,41,66,0.14)] sm:p-8 ${
                    app.isPrimary
                      ? 'border border-[#F5DFAA] hover:border-[#E5B84B]'
                      : 'border border-slate-200/90 hover:border-[#E5B84B]'
                  }`}
                >
                <div>
                  {/* Card Top Row */}
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                        app.isPrimary
                          ? 'bg-[#D99B16] text-white shadow-sm'
                          : 'bg-[#FFF4D6] text-[#B87B0A]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="rounded-full bg-[#FAF6EA] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-600">
                      {app.badge}
                    </span>
                  </div>

                  {/* Card Title & Description */}
                  <h3 className="mt-6 text-[22px] font-extrabold tracking-tight text-[#081F36]">
                    {app.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-slate-600">
                    {app.description}
                  </p>

                  {/* Divider */}
                  <div className="my-6 border-t border-slate-100" />

                  {/* Checklist */}
                  <ul className="space-y-3">
                    {app.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2.5 text-[14px] font-medium text-slate-700"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-[#C88A16]"
                          strokeWidth={2.4}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Action Link */}
                <div className="mt-7">
                  <a
                    href={app.targetHref}
                    className="group inline-flex items-center gap-1.5 text-[14px] font-bold text-[#9E6600] transition hover:text-[#784D00]"
                  >
                    <span>Explore this app</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.article>

              {/* Cute Social Media Icons below each app card */}
              <div className="mt-3.5 flex items-center justify-between px-2">
                <span className="text-[11.5px] font-medium text-slate-400">
                  Follow {app.id === 'parent-app' ? 'Parent App' : 'Driver App'} updates
                </span>
                <SocialComingSoonButtons onClick={handleOpenSocialToast} />
              </div>
              </div>
            );
          })}
        </div>
      </div>

      <SocialComingSoonToast
        isOpen={socialToastOpen}
        onDismiss={() => setSocialToastOpen(false)}
      />
    </section>
  );
}
