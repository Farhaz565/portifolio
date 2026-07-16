import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { GooeyCursor } from "../ui/GooeyCursor";

export const Hero = () => {
  const containerRef = useRef(null);``
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax effects for the 3 middle images
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section ref={containerRef} className="pt-32 pb-24 relative overflow-hidden">
      {/* Huge Header */}
 <div
  className="relative text-center mb-16 overflow-hidden rounded-[40px] py-12"
>
  {/* Base Text */}
  <h1 className="relative z-0 text-[9vw] md:text-[10vw] font-black tracking-tighter leading-[0.88] text-[#111111] uppercase select-none">
    FARHAZ
    <br />
    AHMAD
  </h1>

  <GooeyCursor />

  {/* Decorative Icons */}
  <div className="absolute top-0 left-4 md:left-12 text-[#111111] w-12 md:w-24">
    <svg viewBox="0 0 100 100" fill="currentColor">
      <path d="M50 0L57 43L100 50L57 57L50 100L43 57L0 50L43 43L50 0Z" />
    </svg>
  </div>

  <div className="absolute bottom-0 right-4 md:right-12 w-12 md:w-20">
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-[#111111] fill-[#111111]"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  </div>
</div>
        {/* Decorative Icons */}
        <div className="absolute top-0 left-4 md:left-12 text-[#111111] w-12 md:w-24">
          <svg viewBox="0 0 100 100" fill="currentColor"><path d="M50 0L57 43L100 50L57 57L50 100L43 57L0 50L43 43L50 0Z"/></svg>
        </div>
        <div className="absolute bottom-0 right-4 md:right-12 w-12 md:w-20">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#111111] fill-[#111111]">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
          </svg>
        </div>
      

      {/* Grid Layout below header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12 px-4 md:px-12 relative min-h-[600px]">
        {/* Left Col */}
        <div className="flex flex-col justify-between h-full relative z-10">
          <div className="flex flex-col gap-2">
            <div className="text-4xl md:text-5xl font-bold tracking-tighter-max">©2026</div>
            <div className="text-xl font-bold text-black/50 mb-12">Full Stack Developer<br/>(.NET & React)</div>
          </div>
          <div>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter-max mb-6">Hey!</h2>
            <p className="text-lg font-medium max-w-[280px] leading-relaxed">
              I'm Farhaz Ahmad, a builder based in India, currently working on high-quality web applications and scalable backends.
            </p>
          </div>
        </div>

        {/* Center Col - The 3 overlapping images */}
        <div className="relative h-[350px] md:h-[400px] lg:h-[600px] flex justify-center items-center mt-12 lg:mt-0 w-full max-w-[320px] md:max-w-none mx-auto">
          {/* Top image */}
          <motion.div style={{ y: y1 }} className="absolute top-0 w-[140px] h-[180px] md:w-[220px] md:h-[300px] rounded-[20px] md:rounded-[30px] overflow-hidden z-30 bg-[#111111] shadow-2xl border border-white/10">
             <img src="/farhaz.jpg" className="w-full h-full object-cover object-top" alt="Farhaz Ahmad" />
          </motion.div>
          {/* Middle image - user's photo with dark tint overlay */}
          <motion.div style={{ y: y2 }} className="absolute top-[20%] right-[-10px] md:right-0 lg:right-[-10%] w-[100px] h-[280px] md:w-[140px] md:h-[420px] rounded-full overflow-hidden z-20 shadow-2xl border border-white/10 bg-[#1a0a0a]">
             <img src="/farhaz.jpg" className="w-full h-full object-cover object-top opacity-70 grayscale" alt="Farhaz Ahmad" />
             <div className="absolute inset-0 bg-red-900/40 mix-blend-multiply" />
          </motion.div>
          {/* Bottom image */}
          <motion.div style={{ y: y3 }} className="absolute bottom-0 w-[200px] h-[140px] md:w-[320px] md:h-[200px] rounded-[20px] md:rounded-[30px] overflow-hidden z-10 bg-[#111111] shadow-2xl">
            <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-60" alt="Workspace" />
          </motion.div>
        </div>

        {/* Right Col */}
        <div className="flex flex-col justify-between h-full text-left md:text-right relative z-10 mt-12 lg:mt-0">
          <div className="flex flex-col items-start md:items-end gap-4 mb-12">
            <div className="text-xs md:text-sm font-bold tracking-widest uppercase">
              /CREATING SINCE 2020
            </div>
            <div className="flex gap-4">
              <a href="https://github.com/Farhaz565" target="_blank" rel="noopener noreferrer" className="text-black hover:opacity-60 transition-opacity"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg></a>
              <a href="https://linkedin.com/in/farhaz-ahmad" target="_blank" rel="noopener noreferrer" className="text-black hover:opacity-60 transition-opacity"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></a>
              <a href="mailto:fkfarhaz8@gmail.com" className="text-black hover:opacity-60 transition-opacity"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></a>
            </div>
          </div>
          <div className="text-left md:text-right mt-auto">
            <p className="text-sm md:text-base font-medium max-w-[340px] ml-auto leading-relaxed mb-8">
              I build secure, scalable, and user-friendly web applications using ASP.NET Core, React, SQL Server, and REST APIs. Passionate about clean architecture, problem solving, and creating impactful digital products.
            </p>
            <div className="flex flex-col md:flex-row items-end md:items-center justify-end gap-6">
              <a href="#projects" className="inline-flex items-center gap-2 font-bold border-b-2 border-[#111111] pb-1 hover:opacity-60 transition-opacity text-sm md:text-base whitespace-nowrap">
                View Projects
              </a>
              <a href="/resume.pdf" download className="inline-flex items-center gap-2 font-bold border-b-2 border-[#111111] pb-1 hover:opacity-60 transition-opacity text-sm md:text-base whitespace-nowrap">
                Download Resume
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 font-bold border-b-2 border-[#111111] pb-1 hover:opacity-60 transition-opacity text-sm md:text-base whitespace-nowrap">
                Hire Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
