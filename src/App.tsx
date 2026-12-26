import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Session } from "@supabase/supabase-js";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ResultsMarquee from "./components/ResultsMarquee";
import GuestGenerator from "./components/GuestGenerator";
import HowItWorks from "./components/HowItWorks";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import AuthModal, { type AuthMode } from "./components/AuthModal";
// Route-level code splitting: the landing page stays in the entry chunk
// (it must paint instantly), everything else loads on navigation.
const Preview = lazy(() => import("./pages/Preview"));
const Admin = lazy(() => import("./pages/Admin"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));

function RouteFallback() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-white/10 border-t-primary animate-spin" />
    </div>
  );
}
import { supabase } from "./lib/supabase";
import { checkIsAdmin, clearAdminCache } from "./lib/admin";

function LandingPage({
  session,
  isAdmin,
  onLogout,
}: {
  session: Session | null;
  isAdmin: boolean;
  onLogout: () => void;
}) {
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const guestGeneratorRef = useRef<HTMLDivElement>(null);

  const handleGenerateStart = () => {
    if (session) {
      window.location.assign("/dashboard");
    } else {
      // Scroll to guest generator section
      guestGeneratorRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <Navbar
        session={session}
        isAdmin={isAdmin}
        onOpenAuth={(mode) => setAuthMode(mode)}
        onLogout={onLogout}
      />
      <Hero onStart={handleGenerateStart} />
      <ResultsMarquee />
      <GuestGenerator sectionRef={guestGeneratorRef} />
      <HowItWorks />
      <FAQ />
      <Footer />
      {authMode && (
        <AuthModal
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onSwitchMode={setAuthMode}
        />
      )}
    </div>
  );
}

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  // Until the initial getSession() resolves, session is null even for
  // logged-in users — rendering routes then bounces them off /dashboard.
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      if (s) checkIsAdmin().then(setIsAdmin);
    }).finally(() => setAuthReady(true));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      if (s) {
        checkIsAdmin().then(setIsAdmin);
      } else {
        setIsAdmin(false);
        clearAdminCache();
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  if (!authReady) {
    return <RouteFallback />;
  }

  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              session={session}
              isAdmin={isAdmin}
              onLogout={() => supabase.auth.signOut()}
            />
          }
        />
        <Route
          path="/dashboard/*"
          element={
            <Dashboard
              session={session}
              isAdmin={isAdmin}
              onLogout={() => supabase.auth.signOut()}
            />
          }
        />
        <Route
          path="/pricing"
          element={
            <Pricing
              session={session}
              isAdmin={isAdmin}
              onLogout={() => supabase.auth.signOut()}
            />
          }
        />
        <Route
          path="/terms"
          element={
            <Terms
              session={session}
              isAdmin={isAdmin}
              onLogout={() => supabase.auth.signOut()}
            />
          }
        />
        <Route
          path="/privacy"
          element={
            <Privacy
              session={session}
              isAdmin={isAdmin}
              onLogout={() => supabase.auth.signOut()}
            />
          }
        />
        <Route path="/preview/:jobId" element={<Preview />} />
        <Route path="/admin" element={<Admin session={session} />} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
