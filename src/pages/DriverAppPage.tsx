import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DriverHeroSection } from '@/components/sections/DriverHeroSection';
import { DriverForVehicleSection } from '@/components/sections/DriverForVehicleSection';
import { DriverJourneyWorkflowSection } from '@/components/sections/DriverJourneyWorkflowSection';
import { DriverScreenGallerySection } from '@/components/sections/DriverScreenGallerySection';
import { CtaBannerSection } from '@/components/sections/CtaBannerSection';
import { WaitlistModal } from '@/components/waitlist/WaitlistModal';

export function DriverAppPage() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#0F2942]">
      <Navbar
        activeLink="Driver App"
        onOpenWaitlist={() => setWaitlistOpen(true)}
      />
      <main>
        <DriverHeroSection onOpenWaitlist={() => setWaitlistOpen(true)} />
        <DriverForVehicleSection />
        <DriverJourneyWorkflowSection />
        <DriverScreenGallerySection />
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
