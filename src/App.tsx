import { useEffect } from 'react';
import { initSmoothScrolling } from './utils/smoothScroll';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { TechStack } from './components/sections/TechStack';
import { WhyChooseMe } from './components/sections/WhyChooseMe';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { CaseStudies } from './components/sections/CaseStudies';
import { GithubSection } from './components/sections/GithubSection';
import { CurrentlyLearning } from './components/sections/CurrentlyLearning';
import { Resume } from './components/sections/Resume';
import { Contact } from './components/sections/Contact';


function App() {
  useEffect(() => {
    const lenis = initSmoothScrolling();
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-[#F4F2EE] min-h-screen text-[#111111]">
      <Navbar />
      <main className="max-w-[1440px] mx-auto px-4 md:px-8">
        <Hero />
        <About />
        <TechStack />
        <WhyChooseMe />
        <Experience />
        <Projects />
        <CaseStudies />
        <GithubSection />
        <CurrentlyLearning />
        <Resume />
        <Contact />
      </main>

      <footer className="bg-[#111111] text-[#F4F2EE] pt-16 pb-12 rounded-t-[40px] mt-16 px-4 md:px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter-max leading-none mb-6">
                Building<br/>Digital<br/>Experiences.
              </h2>
              <p className="text-xl font-medium opacity-50">Full Stack Developer • ASP.NET Core • React • SQL Server</p>
            </div>
            <div className="flex gap-12 mt-12 md:mt-0">
              <div className="flex flex-col gap-4">
                <span className="text-sm font-bold opacity-50 mb-2 tracking-widest uppercase">/ Socials</span>
                <a href="https://github.com/Farhaz565" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity text-sm">GitHub</a>
                <a href="https://linkedin.com/in/farhaz-ahmad" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity text-sm">LinkedIn</a>
                <a href="mailto:fkfarhaz8@gmail.com" className="hover:opacity-70 transition-opacity text-sm">Email</a>
              </div>
            </div>
          </div>
          <div className="text-[11vw] font-black tracking-tighter-max text-white/5 text-center leading-none select-none">
            FARHAZ AHMAD
          </div>
          <div className="text-center mt-8 text-sm opacity-30 font-medium">
            © 2026 Farhaz Ahmad. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
