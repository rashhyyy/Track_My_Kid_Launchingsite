import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BusFront } from 'lucide-react';
import {
  SocialComingSoonButtons,
  SocialComingSoonToast,
} from '@/components/social/SocialComingSoonToast';

interface FooterProps {
  onOpenWaitlist: () => void;
}

const footerColumns = [
  {
    title: 'PLATFORM',
    links: [
      { label: 'Home', href: '/' },
      { label: 'How It Works', href: '/how-it-works' },
      { label: 'Features', href: '/features' },
    ],
  },
  {
    title: 'APPLICATIONS',
    links: [
      { label: 'Parent App', href: '/parent-app' },
      { label: 'Driver & Attendant App', href: '/driver-app' },
    ],
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'About Us', href: '/about-us' },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Contact', href: '/#waitlist' },
    ],
  },
  {
    title: 'LEGAL',
    links: [
      { label: 'Privacy Policy', href: '/#waitlist' },
      { label: 'Terms & Conditions', href: '/#waitlist' },
    ],
  },
];

export function Footer({ onOpenWaitlist }: FooterProps) {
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
    <footer className="bg-[#0A213A] bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:44px_44px] text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Footer Content */}
        <div className="grid gap-12 pb-12 pt-16 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#E2A322] text-[#081F36] shadow-sm">
                <BusFront className="h-5 w-5" strokeWidth={2.2} />
                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-white ring-2 ring-[#0A213A]" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-white">
                Track My Kid
              </span>
            </a>

            <p className="mt-4 max-w-xs text-[13px] leading-[1.68] text-slate-300">
              A school bus child tracking system built on two connected mobile
              applications — one for parents, one for drivers and attendants.
              Currently in development.
            </p>

            <p className="mt-5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#E5B84B]">
              Connected. Safer. Smarter.
            </p>

            <div className="mt-5">
              <button
                type="button"
                onClick={onOpenWaitlist}
                className="group inline-flex items-center gap-2 rounded-full bg-[#E2A322] px-5 py-2.5 text-[13px] font-bold text-[#081F36] shadow-sm transition hover:bg-[#EDA927] active:scale-[0.98]"
              >
                <span>Join the Waitlist</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
              <p className="mt-2.5 text-[11px] text-slate-400">
                Launching soon — no download links yet.
              </p>
            </div>

            <div className="mt-6">
              <SocialComingSoonButtons
                onClick={handleOpenSocialToast}
                variant="dark"
                label="Social links coming soon"
              />
            </div>
          </div>

          {/* 4 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8 lg:pt-1">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-200">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-[13.5px] text-slate-300 transition hover:text-[#E5B84B]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-[12px] text-slate-400 sm:flex-row">
          <p>© 2026 Track My Kid. A university software engineering project.</p>
          <div className="flex items-center gap-6">
            <a href="#waitlist" className="transition hover:text-white">
              Privacy Policy
            </a>
            <a href="#waitlist" className="transition hover:text-white">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>

      <SocialComingSoonToast
        isOpen={socialToastOpen}
        onDismiss={() => setSocialToastOpen(false)}
      />
    </footer>
  );
}
