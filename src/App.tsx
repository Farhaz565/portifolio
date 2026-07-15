import { useEffect } from 'react';
import { initSmoothScrolling } from './utils/smoothScroll';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { ImmersiveText } from './components/sections/ImmersiveText';
import { Services } from './components/sections/Services';
import { Projects } from './components/sections/Projects';
import { Testimonials } from './components/sections/Testimonials';
import { Contact } from './components/sections/Contact';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Statement } from './components/sections/Statement';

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
        <ImmersiveText />
        <Services />
        <Experience/>
        <Statement/>
        <Projects />
        <Testimonials />
        <Contact />
        <About/>
      </main>

      <footer className="bg-[#111111] text-[#F4F2EE] pt-32 pb-12 rounded-t-[40px] mt-32 px-4 md:px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24">
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter-max leading-none">
              Building<br/>Digital<br/>Experiences.
            </h2>
            <div className="flex gap-16 mt-12 md:mt-0">
              <div className="flex flex-col gap-4">
                <span className="text-sm font-medium opacity-50 mb-2">/Quick links</span>
                <a href="#" className="hover:opacity-70 transition-opacity bg-white/10 px-4 py-2 rounded-full text-sm">Home</a>
                <a href="#" className="hover:opacity-70 transition-opacity bg-white/10 px-4 py-2 rounded-full text-sm">About Me</a>
                <a href="#" className="hover:opacity-70 transition-opacity bg-white/10 px-4 py-2 rounded-full text-sm">Services</a>
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-sm font-medium opacity-50 mb-2">/Contact</span>
                <a href="mailto:hello@example.com" className="hover:opacity-70 transition-opacity text-sm">hello@example.com</a>
              </div>
            </div>
          </div>
          <div className="text-[11vw] font-black tracking-tighter-max text-white/5 text-center leading-none select-none">
            FARHAZ AHMAD
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
