import HeroSection from './components/sections/HeroSection';
import TechStackSection from './components/sections/TechStackSection';
import ProjectsSection from './components/sections/ProjectsSection';
import OpenSourceSection from './components/sections/OpenSourceSection';
import FooterSection from './components/sections/FooterSection';

function App() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <TechStackSection />
      <ProjectsSection />
      <OpenSourceSection />
      <FooterSection />
    </div>
  );
}

export default App;

