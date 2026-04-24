import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects, { ProjectsPage } from './components/Projects';
import CertificationsTestimonials from './components/CertificationsTestimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbox from './components/Chatbox';
import SwUpdatePrompt from './components/SwUpdatePrompt';

export default function App() {
  const [showStartupSplash, setShowStartupSplash] = useState(false);
  const [routeState, setRouteState] = useState(() => ({
    path: window.location.pathname.replace(/\/+$/, ''),
    hash: window.location.hash.replace('#', ''),
  }));
  const isProjectsPage = routeState.path.endsWith('/projects') || routeState.hash === 'all-projects';

  useEffect(() => {
    const syncRouteState = () => {
      setRouteState({
        path: window.location.pathname.replace(/\/+$/, ''),
        hash: window.location.hash.replace('#', ''),
      });
    };

    window.addEventListener('hashchange', syncRouteState);
    window.addEventListener('popstate', syncRouteState);

    return () => {
      window.removeEventListener('hashchange', syncRouteState);
      window.removeEventListener('popstate', syncRouteState);
    };
  }, []);

  useEffect(() => {
    const isMobileViewport = window.matchMedia('(max-width: 640px)').matches;
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    const shouldShowSplash = isMobileViewport || isStandalone;

    if (!shouldShowSplash) return;

    setShowStartupSplash(true);
    const splashTimer = window.setTimeout(() => {
      setShowStartupSplash(false);
    }, 1200);

    return () => window.clearTimeout(splashTimer);
  }, []);

  useEffect(() => {
    if (!isProjectsPage) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [isProjectsPage]);

  if (isProjectsPage) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 font-sans selection:bg-blue-100 dark:selection:bg-blue-900 px-4 sm:px-6 lg:px-8">
        {showStartupSplash && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-slate-950">
            <img
              src="/PWA-ICON-192.png"
              alt="CEJ logo"
              className="w-20 h-20 rounded-2xl shadow-xl"
            />
          </div>
        )}
        <Navbar />
        <main className="min-h-[50vh] max-w-5xl mx-auto pt-3 pb-8">
          <ProjectsPage />
        </main>
        <Footer />
        <SwUpdatePrompt />
        <Chatbox />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 font-sans selection:bg-blue-100 dark:selection:bg-blue-900 px-4 sm:px-6 lg:px-8">
      {showStartupSplash && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-slate-950">
          <img
            src="/PWA-ICON-192.png"
            alt="CEJ logo"
            className="w-20 h-20 rounded-2xl shadow-xl"
          />
        </div>
      )}
      <Navbar />
      <main className="min-h-[50vh] max-w-5xl mx-auto pt-3 pb-8">
        <Hero />
        <Experience />
        <Projects />
        <CertificationsTestimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <SwUpdatePrompt />
      <Chatbox />
    </div>
  );
}
