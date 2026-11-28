import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./contexts/AuthContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { LessonProvider } from "./contexts/LessonContext";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { OfflineBanner } from "./components/layout/OfflineBanner";

// Lazy-loaded routes as strictly required by system constraints
const LandingPage = lazy(() => import("./pages/LandingPage").then((m) => ({ default: m.LandingPage })));
const LoginPage = lazy(() => import("./pages/LoginPage").then((m) => ({ default: m.LoginPage })));
const SignupPage = lazy(() => import("./pages/SignupPage").then((m) => ({ default: m.SignupPage })));
const OnboardingPage = lazy(() => import("./pages/OnboardingPage").then((m) => ({ default: m.OnboardingPage })));
const DashboardPage = lazy(() => import("./pages/DashboardPage").then((m) => ({ default: m.DashboardPage })));
const LiveTranslatePage = lazy(() => import("./pages/LiveTranslatePage").then((m) => ({ default: m.LiveTranslatePage })));
const ContentLibraryPage = lazy(() => import("./pages/ContentLibraryPage").then((m) => ({ default: m.ContentLibraryPage })));
const FlashcardModePage = lazy(() => import("./pages/FlashcardModePage").then((m) => ({ default: m.FlashcardModePage })));
const SavedLessonsPage = lazy(() => import("./pages/SavedLessonsPage").then((m) => ({ default: m.SavedLessonsPage })));
const SessionHistoryPage = lazy(() => import("./pages/SessionHistoryPage").then((m) => ({ default: m.SessionHistoryPage })));
const AdminDashboardPage = lazy(() => import("./pages/AdminDashboardPage").then((m) => ({ default: m.AdminDashboardPage })));
const AdminTeachersPage = lazy(() => import("./pages/AdminTeachersPage").then((m) => ({ default: m.AdminTeachersPage })));
const PricingPage = lazy(() => import("./pages/PricingPage").then((m) => ({ default: m.PricingPage })));
const GuestDemoPage = lazy(() => import("./pages/GuestDemoPage").then((m) => ({ default: m.GuestDemoPage })));
const SettingsPage = lazy(() => import("./pages/SettingsPage").then((m) => ({ default: m.SettingsPage })));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
      retry: 1
    }
  }
});

// App Layout Shell Wrapper
const AppLayout: React.FC = () => {
  const location = useLocation();
  // Flashcard mode requires ZERO chrome (no navbar or footer) as mandated by UX rules
  const isFlashcardMode = location.pathname.startsWith("/library/flashcards");

  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-indigo-950 font-sans">
      {!isFlashcardMode && (
        <>
          <OfflineBanner />
          <Navbar />
        </>
      )}

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center">
              <div className="text-center space-y-3">
                <div className="w-12 h-12 border-4 border-saffron-500 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-sm font-bold text-indigo-900">Loading Bhasha Setu...</p>
              </div>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/translate" element={<LiveTranslatePage />} />
            <Route path="/library" element={<ContentLibraryPage />} />
            <Route path="/library/flashcards" element={<FlashcardModePage />} />
            <Route path="/library/saved" element={<SavedLessonsPage />} />
            <Route path="/history" element={<SessionHistoryPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/teachers" element={<AdminTeachersPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/demo" element={<GuestDemoPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      {!isFlashcardMode && <Footer />}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LanguageProvider>
          <LessonProvider>
            <BrowserRouter>
              <AppLayout />
            </BrowserRouter>
          </LessonProvider>
        </LanguageProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};
export default App;
