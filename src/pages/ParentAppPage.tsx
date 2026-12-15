import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ParentHeroSection } from '@/components/sections/ParentHeroSection';
import { ParentForFamiliesSection } from '@/components/sections/ParentForFamiliesSection';
import { ParentCapabilitiesSection } from '@/components/sections/ParentCapabilitiesSection';
import { ParentScreenGallerySection } from '@/components/sections/ParentScreenGallerySection';
import { ParentHowParentsUseSection } from '@/components/sections/ParentHowParentsUseSection';
import { CtaBannerSection } from '@/components/sections/CtaBannerSection';
import { WaitlistModal } from '@/components/waitlist/WaitlistModal';

export function ParentAppPage() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#0F2942]">
      <Navbar
        activeLink="Parent App"
        onOpenWaitlist={() => setWaitlistOpen(true)}
      />
      <main>
        <ParentHeroSection onOpenWaitlist={() => setWaitlistOpen(true)} />
        <ParentForFamiliesSection />
        <ParentCapabilitiesSection />
        <ParentScreenGallerySection />
        <ParentHowParentsUseSection />
        <CtaBannerSection onOpenWaitlist={() => setWaitlistOpen(true)} />
      </main>
      <Footer onOpenWaitlist={() => setWaitlistOpen(true)} />
      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
      />
    </div>
  );
}
