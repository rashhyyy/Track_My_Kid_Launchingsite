import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BusFront, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeLink?: string;
  onOpenWaitlist: () => void;
}

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Parent App', to: '/parent-app' },
  { label: 'Driver App', to: '/driver-app' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Features', to: '/features' },
  { label: 'About Us', to: '/about-us' },
];

export function Navbar({ activeLink = 'Home', onOpenWaitlist }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2942] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <BusFront className="h-[18px] w-[18px]" strokeWidth={2.2} />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#F5B731] ring-2 ring-white" />
          </div>
          <span className="text-[17px] font-extrabold tracking-tight text-[#0F2942]">
            Track My Kid
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => {
            const isActive = link.label === activeLink;
            return (
              <Link
                key={link.label}
                to={link.to}
                className={`relative py-1.5 text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'font-semibold text-[#9E6600]'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#D99B26]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenWaitlist}
            className="btn-pop hidden rounded-full bg-[#0F2942] px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-sm hover:bg-[#173A5C] hover:shadow-md sm:inline-flex"
          >
            Join the Waitlist
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="btn-pop inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0F2942] lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => {
                const isActive = link.label === activeLink;
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#FEF6E4] font-semibold text-[#9E6600]'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-[#0F2942]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWaitlist();
                }}
                className="btn-pop mt-2 w-full rounded-full bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#173A5C]"
              >
                Join the Waitlist
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
