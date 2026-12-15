import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { ParentAppPage } from '@/pages/ParentAppPage';
import { DriverAppPage } from '@/pages/DriverAppPage';
import { HowItWorksPage } from '@/pages/HowItWorksPage';
import { FeaturesPage } from '@/pages/FeaturesPage';
import { AboutUsPage } from '@/pages/AboutUsPage';
import { ChatbotWidget } from '@/components/chatbot/ChatbotWidget';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return true;
        }
        return false;
      };

      if (!scrollToTarget()) {
        const frame = window.requestAnimationFrame(() => {
          scrollToTarget();
        });
        return () => window.cancelAnimationFrame(frame);
      }
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return null;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/parent-app" element={<ParentAppPage />} />
        <Route path="/driver-app" element={<DriverAppPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ChatbotWidget />
    </BrowserRouter>
  );
}
