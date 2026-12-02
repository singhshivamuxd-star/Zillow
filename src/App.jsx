import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';

import { SplashScreen } from './pages/SplashScreen';
import { OnboardingScreen } from './pages/OnboardingScreen';
import { HomeScreen } from './pages/HomeScreen';
import { ExploreScreen } from './pages/ExploreScreen';
import { FiltersScreen } from './pages/FiltersScreen';
import { MapScreen } from './pages/MapScreen';
import { PropertyDetailsScreen } from './pages/PropertyDetailsScreen';
import { FullscreenGalleryScreen } from './pages/FullscreenGalleryScreen';
import { ContactAgentScreen } from './pages/ContactAgentScreen';
import { ScheduleTourScreen } from './pages/ScheduleTourScreen';
import { SavedScreen } from './pages/SavedScreen';
import { CompareScreen } from './pages/CompareScreen';
import { ToursScreen } from './pages/ToursScreen';
import { MessagesScreen } from './pages/MessagesScreen';
import { ProfileScreen } from './pages/ProfileScreen';
import { NotificationsScreen } from './pages/NotificationsScreen';
import { SettingsScreen } from './pages/SettingsScreen';
import { HelpScreen } from './pages/HelpScreen';
import { BuyGuideScreen } from './pages/BuyGuideScreen';
import { RentGuideScreen } from './pages/RentGuideScreen';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppRoutes() {
  const { pathname } = useLocation();
  const hideNav =
    pathname === '/' ||
    pathname === '/splash' ||
    pathname === '/onboarding' ||
    pathname.endsWith('/gallery');

  return (
    <AppLayout hideNav={hideNav}>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-full"
        >
          <Routes location={useLocation()}>
        <Route path="/" element={<Navigate to="/explore" replace />} />
        <Route path="/splash" element={<SplashScreen />} />
        <Route path="/onboarding" element={<OnboardingScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/explore" element={<ExploreScreen />} />
        <Route path="/filters" element={<FiltersScreen />} />
        <Route path="/map" element={<MapScreen />} />
        <Route path="/property/:id" element={<PropertyDetailsScreen />} />
        <Route path="/property/:id/gallery" element={<FullscreenGalleryScreen />} />
        <Route path="/contact" element={<ContactAgentScreen />} />
        <Route path="/contact-agent/:id" element={<ContactAgentScreen />} />
        <Route path="/schedule-tour/:id" element={<ScheduleTourScreen />} />
        <Route path="/saved" element={<SavedScreen />} />
        <Route path="/compare" element={<CompareScreen />} />
        <Route path="/tours" element={<ToursScreen />} />
        <Route path="/messages" element={<MessagesScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/notifications" element={<NotificationsScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        <Route path="/help" element={<HelpScreen />} />
        <Route path="/guides/buy" element={<BuyGuideScreen />} />
        <Route path="/guides/rent" element={<RentGuideScreen />} />
        <Route path="*" element={<Navigate to="/explore" replace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </AppLayout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
