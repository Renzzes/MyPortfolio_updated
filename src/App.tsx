import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects, { ProjectsPage } from './components/Projects';
import CertificationsTestimonials from './components/CertificationsTestimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbox from './components/Chatbox';
import PwaInstallPrompt from './components/PwaInstallPrompt';

export default function App() {
  const isProjectsPage = window.location.pathname.replace(/\/+$/, '') === '/projects';

  if (isProjectsPage) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 font-sans selection:bg-blue-100 dark:selection:bg-blue-900 px-4 sm:px-6 lg:px-8">
        <Navbar />
        <main className="min-h-[50vh] max-w-5xl mx-auto pt-3 pb-8">
          <ProjectsPage />
        </main>
        <Footer />
        <PwaInstallPrompt />
        <Chatbox />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 font-sans selection:bg-blue-100 dark:selection:bg-blue-900 px-4 sm:px-6 lg:px-8">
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
      <PwaInstallPrompt />
      <Chatbox />
    </div>
  );
}
