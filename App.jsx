import React, { useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AuthPage from './components/AuthPage';
import OnboardingModal from './components/OnboardingModal';
import NutritionTracker from './components/NutritionTracker';
import WorkoutsEngine from './components/WorkoutsEngine';
import RoutinesView from './components/RoutinesView';
import SevenDayHistory from './components/SevenDayHistory';
import AboutView from './components/AboutView';
import MacroCalculator from './components/MacroCalculator';
import WaterTracker from './components/WaterTracker';
import UserDashboard from './components/UserDashboard';
import AdminPortal from './components/AdminPortal';
import Footer from './components/Footer';
import AxomFitCoach from './components/AxomFitCoach';
import WorkoutTimerPill from './components/WorkoutTimerPill';
import AlarmRingingModal from './components/AlarmRingingModal';
import { useApp } from './context/AppContext';

export default function App() {
  const {
    clerkLoaded,
    isSignedIn,
    onboardingCompleted,
    completeOnboarding,
    currentProfile,
    adminUser,
    theme,
    toggleTheme,
    lang,
    toggleLanguage,
    t
  } = useApp();

  const [activeTab, setActiveTab] = useState('home');
  const [authAdminModalOpen, setAuthAdminModalOpen] = useState(false);

  if (!clerkLoaded) {
    return (
      <div className="min-h-screen bg-[#090c10] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#064e3b] via-[#0d9488] to-[#d4a353] flex items-center justify-center text-white text-xl font-extrabold shadow-xl animate-pulse">
          অ
        </div>
        <p className="text-[11px] font-mono text-emerald-400 tracking-[0.2em] uppercase">{t.loadingPlatform}</p>
      </div>
    );
  }

  if (!isSignedIn && !adminUser) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#f7f7f5] dark:bg-[#090c10] text-zinc-900 dark:text-zinc-100 flex flex-col transition-colors">
          <header className="border-b border-stone-200/80 dark:border-white/[0.08] bg-white/85 dark:bg-[#0b0f14]/85 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#064e3b] via-[#0d9488] to-[#0a0e12] flex items-center justify-center text-white font-extrabold text-base border border-emerald-500/30">
                অ
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-extrabold tracking-tight text-zinc-900 dark:text-white uppercase">
                    {t.brandName}<span className="text-emerald-600 dark:text-emerald-400">{t.brandSuffix}</span>
                  </span>
                </div>
                <p className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 -mt-0.5">
                  {t.tagline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 hidden sm:inline uppercase tracking-[0.14em]">
                {t.zeroEquipHeritage}
              </span>
              <div className="flex items-center gap-1 border-l border-stone-200 dark:border-white/[0.08] pl-3">
                <button
                  onClick={toggleLanguage}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-zinc-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'অসমীয়া' : 'EN'}
                </button>
                <button
                  onClick={toggleTheme}
                  aria-label="Toggle Theme"
                  className="p-1.5 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4 text-[#d4a353]" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </header>

          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <AuthPage
              setActiveTab={setActiveTab}
              adminModalOpen={authAdminModalOpen}
              setAdminModalOpen={setAuthAdminModalOpen}
            />
          </main>

          <AxomFitCoach />

          <Footer setActiveTab={setActiveTab} onAdminClick={() => setAuthAdminModalOpen(true)} />
        </div>
      </MotionConfig>
    );
  }

  if (isSignedIn && !adminUser && (!onboardingCompleted || !currentProfile?.fitness_goal)) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#090c10] flex flex-col items-center justify-center p-4">
          <OnboardingModal
            onComplete={async (profileData) => {
              await completeOnboarding(profileData);
              setActiveTab('home');
            }}
          />
        </div>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f7f7f5] dark:bg-[#090c10] text-zinc-900 dark:text-zinc-100 flex flex-col transition-colors selection:bg-emerald-500 selection:text-white">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

        <AnimatePresence mode="wait">
          {activeTab === 'home' ? (
            <motion.main
              key="tab-home"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 w-full"
            >
              <Home setActiveTab={setActiveTab} />
            </motion.main>
          ) : (
            <motion.main
              key={`tab-${activeTab}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8"
            >
              {activeTab === 'workouts' && <WorkoutsEngine />}
              {activeTab === 'nutrition' && <NutritionTracker />}
              {activeTab === 'routines' && <RoutinesView setActiveTab={setActiveTab} />}
              {activeTab === '7days' && <SevenDayHistory setActiveTab={setActiveTab} />}
              {activeTab === 'about' && <AboutView setActiveTab={setActiveTab} />}
              {activeTab === 'dashboard' && <UserDashboard setActiveTab={setActiveTab} />}
              {activeTab === 'calculator' && <MacroCalculator />}
              {activeTab === 'water' && <WaterTracker />}
              {activeTab === 'admin' && <AdminPortal setActiveTab={setActiveTab} />}
            </motion.main>
          )}
        </AnimatePresence>

        <WorkoutTimerPill activeTab={activeTab} setActiveTab={setActiveTab} />

        <AlarmRingingModal setActiveTab={setActiveTab} />

        <AxomFitCoach />

        <Footer setActiveTab={setActiveTab} />
      </div>
    </MotionConfig>
  );
}
