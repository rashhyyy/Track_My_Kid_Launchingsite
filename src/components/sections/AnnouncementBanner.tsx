import { ArrowRight, Bell } from 'lucide-react';

interface AnnouncementBannerProps {
  onOpenWaitlist: () => void;
}

export function AnnouncementBanner({ onOpenWaitlist }: AnnouncementBannerProps) {
  return (
    <div className="border-y border-[#F3DFB1] bg-[#FFF6DF] px-4 py-2.5">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2.5 text-center text-[13px] font-medium text-[#3B2E14]">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F7E3B5] text-[#9E6600]">
          <Bell className="h-3.5 w-3.5" />
        </span>
        <span>
          Track My Kid is coming soon. Join the waitlist and stay updated.
        </span>
        <button
          type="button"
          onClick={onOpenWaitlist}
          className="btn-pop group inline-flex items-center gap-1 font-bold text-[#9E6600] underline decoration-[#C88A16] underline-offset-4 hover:text-[#784D00]"
        >
          <span>Join now</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
}
