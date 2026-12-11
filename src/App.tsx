import { Navbar } from './components/Navbar.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { TechStackSection } from './components/TechStackSection.tsx';
import { ProjectsSection } from './components/ProjectsSection.tsx';
import { EducationSection } from './components/EducationSection.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { Footer } from './components/Footer.tsx';
import { Aurora } from './components/Aurora.tsx';

// Vercel-style portfolio: hero plus five sections over a drifting blue aurora.
export function App() {
  return (
    <div className="relative isolate min-h-screen bg-canvas text-fg">
      <Aurora />

      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-canvas"
      >
        Saltar al contenido
      </a>

      <Navbar />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <main id="contenido">
          <HeroSection />
          <TechStackSection />
          <ProjectsSection />
          <EducationSection />
          <AboutSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
