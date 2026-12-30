import { Navbar } from './components/Navbar.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { TechStackSection } from './components/TechStackSection.tsx';
import { ProjectsSection } from './components/ProjectsSection.tsx';
import { EducationSection } from './components/EducationSection.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { Footer } from './components/Footer.tsx';
import { Aurora } from './components/Aurora.tsx';
import { LanguageProvider } from './context/LanguageContext.tsx';
import { useLanguage } from './context/useLanguage.ts';
import { getPortfolioContent } from './data/portfolioData.ts';

function PortfolioLayout() {
  const { lang } = useLanguage();
  const content = getPortfolioContent(lang);

  return (
    <div className="relative isolate min-h-screen overflow-x-clip text-fg">
      <Aurora />

      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-canvas"
      >
        {content.skipToContent}
      </a>

      <Navbar />

      <div className="relative z-10 mx-auto max-w-5xl px-5 pt-16 sm:px-8">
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

// Vercel-style portfolio: hero plus five sections over a drifting blue aurora.
export function App() {
  return (
    <LanguageProvider>
      <PortfolioLayout />
    </LanguageProvider>
  );
}

export default App;
