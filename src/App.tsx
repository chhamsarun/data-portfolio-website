import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { JourneySection } from './components/JourneySection';
import { CareerGoalsSection } from './components/CareerGoalsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#090B10] text-zinc-100">
      {/* Subtle dark backdrop grid & soft ambient glow */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="bg-subtle-grid absolute inset-0 opacity-60" />
        <div className="absolute -top-44 -left-44 h-[480px] w-[480px] rounded-full bg-sky-500/10 blur-[130px]" />
        <div className="absolute top-1/3 -right-44 h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[130px]" />
      </div>

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <JourneySection />
        <CareerGoalsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
