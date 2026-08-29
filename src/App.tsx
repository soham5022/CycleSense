import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CycleProvider } from './context/CycleContext';

// Layout & Components
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { BottomNav } from './components/layout/BottomNav';
import { MedicalDisclaimerBanner, MedicalDisclaimerModal } from './components/layout/MedicalDisclaimer';
import { PeriodLogModal } from './components/tracker/PeriodLogModal';
import { SymptomLogModal } from './components/tracker/SymptomLogModal';
import { ClinicalReportModal } from './components/timeline/ClinicalReportModal';

// Pages
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { PeriodTrackerPage } from './pages/PeriodTrackerPage';
import { CycleHistoryPage } from './pages/CycleHistoryPage';
import { SymptomsPage } from './pages/SymptomsPage';
import { InsightsPage } from './pages/InsightsPage';
import { PredictionPage } from './pages/PredictionPage';
import { HealthTimelinePage } from './pages/HealthTimelinePage';
import { SettingsPage } from './pages/SettingsPage';

const AppLayout: React.FC = () => {
  const location = useLocation();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const isStandalonePage = ['/', '/login', '/onboarding'].includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F8] text-[#2D3142]">
      {/* Top Navbar */}
      <Navbar onMobileMenuToggle={() => setMobileSidebarOpen(true)} />

      {/* Persistent Medical Disclaimer Top Notification Banner */}
      <MedicalDisclaimerBanner />

      {/* Main Body with Sidebar */}
      <div className="flex-1 flex w-full">
        {!isStandalonePage && (
          <Sidebar
            isOpen={mobileSidebarOpen}
            onClose={() => setMobileSidebarOpen(false)}
          />
        )}

        {/* Content Container */}
        <main
          className={`flex-1 transition-all duration-300 ${
            !isStandalonePage ? 'lg:pl-64' : ''
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/onboarding" element={<OnboardingPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/tracker" element={<PeriodTrackerPage />} />
              <Route path="/history" element={<CycleHistoryPage />} />
              <Route path="/symptoms" element={<SymptomsPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/prediction" element={<PredictionPage />} />
              <Route path="/timeline" element={<HealthTimelinePage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (Hidden on Landing/Auth pages) */}
      {!isStandalonePage && <BottomNav />}

      {/* Universal Global Modals */}
      <PeriodLogModal />
      <SymptomLogModal />
      <ClinicalReportModal />
      <MedicalDisclaimerModal />
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <CycleProvider>
        <AppLayout />
      </CycleProvider>
    </BrowserRouter>
  );
}

export default App;
