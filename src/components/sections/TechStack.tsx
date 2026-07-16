import { motion } from 'framer-motion';
import { useState } from 'react';

const GenericTextIcon = ({ text }: { text: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6">
    <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontFamily="monospace" fontSize="8" fontWeight="bold">
      {text}
    </text>
  </svg>
);

const SVGS = {
  react: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M11.95 1.93a10 10 0 00-6.15 6.15A9.97 9.97 0 004 12c0 1.38.28 2.69.77 3.85A10 10 0 008.62 20c.66.42 1.37.77 2.12 1.05.39.14.8.27 1.21.37a9.92 9.92 0 004.91-.48c1.23-.48 2.33-1.18 3.27-2.07a10 10 0 002.8-4.9c.1-.42.17-.85.22-1.28.05-.44.05-.88 0-1.32a9.9 9.9 0 00-.7-3.46 9.97 9.97 0 00-1.85-3.05 10 10 0 00-4.66-2.92A9.92 9.92 0 0012 1.93zm0 2.14c1.1 0 2.14.2 3.1.58A7.8 7.8 0 0118.73 7.3c.7.9.1.5.3 1.25.1.37.15.75.15 1.15s-.05.78-.15 1.15c-.2.75-.84 1.4-1.52 1.92a7.83 7.83 0 01-2.46 1.33c-.96.3-1.97.46-3 .46s-2.04-.15-3-.46a7.83 7.83 0 01-2.46-1.33 7.8 7.8 0 01-1.52-1.92A3.87 3.87 0 014.9 9.7c0-.4.05-.78.15-1.15.2-.75.84-1.4 1.52-1.92a7.83 7.83 0 012.46-1.33c.96-.3 2-.45 3.02-.45h-.1zM12 10a2 2 0 100 4 2 2 0 000-4z"/></svg>,
  ts: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0H1.125zm16.516 11.453c1.781 0 3.25.563 4.156 1.547.453.469.75.984 1.016 1.625l-2.031.844c-.203-.438-.453-.813-.797-1.11-.422-.39-1.078-.624-1.922-.624-1.281 0-2.156.452-2.156 1.296 0 .563.359.938 1.156 1.188l1.453.438c1.688.5 2.688 1.093 3.266 1.843.515.657.781 1.454.781 2.376 0 1.25-.5 2.39-1.453 3.25-1.016.921-2.547 1.421-4.484 1.421-1.625 0-3.031-.359-3.953-.984-.953-.625-1.578-1.516-1.891-2.484l2.125-.797c.234.625.609 1.171 1.094 1.547.625.484 1.5.765 2.531.765 1.516 0 2.453-.515 2.453-1.453 0-.64-.375-1.11-1.391-1.422l-1.5-.469c-2.313-.719-3.484-2.047-3.484-3.797 0-1.219.531-2.359 1.547-3.203 1.031-.859 2.484-1.359 4.313-1.359zM9.547 11.75v10.594H6.984V11.75H2.438V9.656h11.64v2.094H9.547z"/></svg>,
  js: <GenericTextIcon text="JS" />,
  html: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm17.09 4.189H5.41l.24 2.703h11.205l-.175 1.933H5.89l.235 2.63h10.428l-.48 5.4-4.095 1.135-4.11-1.12-.28-3.136H5.06l.445 5.37L11.977 20.8l6.475-1.78.85-9.42-.03-.27h-.002l.32-3.642v-.006l.006-.067z"/></svg>,
  css: <GenericTextIcon text="CSS3" />,
  tailwind: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/></svg>,
  bootstrap: <GenericTextIcon text="B" />,
  dotnet: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>,
  csharp: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M11.97 1.96c5.54 0 10.02 4.49 10.02 10.03 0 5.53-4.48 10.03-10.02 10.03-5.54 0-10.03-4.5-10.03-10.03C1.94 6.45 6.43 1.96 11.97 1.96zm-3.5 10c0 .94.43 1.8 1.1 2.37l.76-1.1c-.34-.32-.57-.75-.57-1.27 0-1.12.92-1.82 1.9-1.82.52 0 .97.2 1.34.5l.83-1.09c-.64-.47-1.39-.71-2.17-.71-1.8 0-3.19 1.36-3.19 3.12zM15 9h-1.25v2h-1v-2h-1.25v2h-1.5v1.25h1.5v1h-1.5v1.25h1.5v2h1.25v-2h1v2H15v-2h1.5v-1.25H15v-1h1.5V11H15V9zm-1.25 3.25h-1v-1h1v1z"/></svg>,
  node: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M11.75.02c-.22 0-.44.05-.62.16L3.34 4.67a1.44 1.44 0 00-.73 1.25v9.01c0 .52.28 1 .73 1.26l7.79 4.5c.37.21.84.21 1.22 0l7.79-4.5c.45-.26.73-.74.73-1.26V5.92c0-.52-.28-1-.73-1.25L12.37.18c-.19-.11-.4-.16-.62-.16zM6 14.12v-5.22l4.52-2.61v5.22l-4.52 2.61zm11.02.4c-1.3.75-3.08 1.77-3.08 1.77 0 1.24 0 2.47.01 3.7l4.51-2.6v-5.23L14.07 9.6v5.22l2.95-1.7v-.98zM12 18.06l-4.52-2.6V10.25L12 12.85v5.21z"/></svg>,
  express: <GenericTextIcon text="EX" />,
  python: <GenericTextIcon text="PY" />,
  sql: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M12 2C6.48 2 2 3.79 2 6s4.48 4 10 4 10-1.79 10-4-4.48-4-10-4zm0 6c-3.66 0-7.06-1-9-2.67v2.67c0 2.21 4.48 4 10 4s10-1.79 10-4V5.33C21.06 7 17.66 8 12 8zm0 6c-3.66 0-7.06-1-9-2.67v2.67c0 2.21 4.48 4 10 4s10-1.79 10-4v-2.67c-1.94 1.67-5.34 2.67-9 2.67zm0 6c-3.66 0-7.06-1-9-2.67V20c0 2.21 4.48 4 10 4s10-1.79 10-4v-2.67c-1.94 1.67-5.34 2.67-9 2.67z"/></svg>,
  ef: <GenericTextIcon text="EF" />,
  git: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M23.546 10.93L13.067.452a1.42 1.42 0 00-2.013 0L8.56 2.947l3.22 3.22a2.128 2.128 0 011.666 3.19L16.27 12.18c.041.001.082.003.123.003 1.177 0 2.133-.956 2.133-2.133a2.133 2.133 0 00-1.748-2.096L13.791 4.966l-1.396-1.396-8.91 8.91c-.556.556-.556 1.458 0 2.014l10.479 10.479a1.42 1.42 0 002.013 0l7.569-7.569a1.426 1.426 0 000-2.015v-.459zM11.758 11.238a2.132 2.132 0 01-2.906-2.529l-3.078-3.077a2.13 2.13 0 10.978 1.4l2.87 2.87a2.133 2.133 0 001.378 3.523 2.13 2.13 0 002.132-2.133 2.125 2.125 0 00-1.374-2.054z"/></svg>,
  github: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/></svg>,
  docker: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M13.98 10.85H22l-1.34 2.87c-.52 1.13-1.43 1.98-2.6 2.4l-12.8 4.7c-.58.21-1.2.27-1.8.18L2 20.8V12l4-1.47 7.98-2.93v3.25zm-2.03-5.2h2v2h-2v-2zm-3 0h2v2h-2v-2zm-3 0h2v2H5.95v-2zM8.95 2.65h2v2h-2v-2zm3 0h2v2h-2v-2z"/></svg>,
  linux: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M11.96 1.76c-1.44 0-2.82.91-3.6 2.37-1.42 2.63-1.57 6.13-.3 9.07 1.05 2.43 3.6 4.3 6.3 5.3.83.3 1.7.54 2.53.84-2.06 1.98-5.33 2.88-8.22 1.58C6 19.38 5 15.3 5.42 11.75c.18-1.4.67-2.73 1.5-3.8-1.53.5-3.04 1.74-3.5 3.32-.4 1.34-.14 2.8.5 4.02C5.35 18 8.08 21.23 12.38 22c4.4.76 9.38-.85 10.28-5.3.4-2 0-4.06-1.12-5.74-.75-1.13-1.83-2.02-3.05-2.6-1.17-.55-2.5-.78-3.77-.9C15.1 6.55 13.97 3 12.18 1.96c-.07-.04-.14-.1-.22-.2z"/></svg>,
  vercel: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M12 2L2 21h20L12 2z"/></svg>,
  render: <GenericTextIcon text="RN" />,
  flask: <GenericTextIcon text="FL" />,
  django: <GenericTextIcon text="DJ" />,
  azure: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path d="M13.06 5.86L4.54 19.32h5.75l2.25-3.64 4.19 6.84 2.73-16.66z"/></svg>,
};

const CATEGORIES = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: SVGS.react }, { name: 'TypeScript', icon: SVGS.ts }, { name: 'JavaScript', icon: SVGS.js },
      { name: 'HTML5', icon: SVGS.html }, { name: 'CSS3', icon: SVGS.css }, { name: 'Tailwind', icon: SVGS.tailwind }, { name: 'Bootstrap', icon: SVGS.bootstrap }
    ]
  },
  {
    title: 'Backend',
    skills: [
      { name: 'ASP.NET Core', icon: SVGS.dotnet }, { name: 'C#', icon: SVGS.csharp },
      { name: 'Node.js', icon: SVGS.node }, { name: 'Express', icon: SVGS.express }, { name: 'Python', icon: SVGS.python }
    ]
  },
  {
    title: 'Database',
    skills: [
      { name: 'MSSQL', icon: SVGS.sql }, { name: 'MySQL', icon: SVGS.sql },
      { name: 'Entity Framework', icon: SVGS.ef }
    ]
  },
  {
    title: 'DevOps / Deployment',
    skills: [
      { name: 'Git', icon: SVGS.git }, { name: 'GitHub', icon: SVGS.github },
      { name: 'Docker', icon: SVGS.docker }, { name: 'Linux', icon: SVGS.linux },
      { name: 'Vercel', icon: SVGS.vercel }, { name: 'Render', icon: SVGS.render }
    ]
  },
  {
    title: 'Python Frameworks',
    skills: [
      { name: 'Flask', icon: SVGS.flask }, { name: 'Django', icon: SVGS.django }
    ]
  },
  {
    title: 'Cloud',
    skills: [
      { name: 'Azure', icon: SVGS.azure }
    ]
  }
];

export const TechStack = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="tech-stack" className="py-16 md:py-12 border-t border-black/5 bg-[#050505] relative flex flex-col justify-center min-h-[700px]">
      {/* Subtle dotted background inside the section */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col h-full">
        
        {/* Header centered */}
        <motion.div 
          className="mb-16 text-center flex-shrink-0"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
            <span className="text-white">TECH </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">STACK</span>
          </h2>
          <p className="text-xs md:text-sm text-white/50 tracking-widest uppercase font-medium">
            Technologies I Use to Build Modern Applications
          </p>
        </motion.div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-start flex-grow relative">
          
          {/* LEFT: Animated Layered Stack Illustration */}
          <div className="hidden md:flex flex-col items-center justify-start sticky top-[120px] w-full h-fit">
            <motion.div 
              className="relative w-full h-[450px] flex justify-center items-center mt-12"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              viewport={{ once: true }}
            >
              {/* Soft background glow */}
              <div className="absolute w-[200px] h-[200px] bg-white/5 rounded-full blur-[80px]"></div>

              {CATEGORIES.map((cat, i) => {
                const isActive = activeCategory === i;
                const layerIndex = CATEGORIES.length - 1 - i;
                const yPos = (layerIndex * -35) + 80;

                return (
                  <motion.div
                    key={i}
                    className={`absolute w-[160px] h-[160px] lg:w-[220px] lg:h-[220px] border backdrop-blur-md rounded-xl flex items-center justify-center transition-colors duration-500
                      ${isActive ? 'bg-white/10 border-white/40 shadow-[0_0_40px_rgba(255,255,255,0.2)]' : 'bg-white/5 border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.02)]'}
                    `}
                    style={{
                      transformStyle: 'preserve-3d',
                      zIndex: CATEGORIES.length - i
                    }}
                    initial={{ y: 50, rotateX: 60, rotateZ: -45 }}
                    animate={{ 
                      y: isActive ? yPos - 15 : yPos, 
                      rotateX: 60, 
                      rotateZ: -45,
                      scale: isActive ? 1.05 : 1
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 70,
                      damping: 15
                    }}
                  >

                    {/* Center glowing dot to represent data */}
                    <div className={`w-3 h-3 rounded-full transition-all duration-500 shadow-[0_0_15px_white]
                      ${isActive ? 'opacity-100 bg-white' : 'opacity-20 bg-white/50'}
                    `}></div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* RIGHT: Modern Cards Grid */}
          <div className="flex flex-col gap-24 pb-32 w-full pt-10 md:pt-24 relative">
            
            {/* Scroll progress line */}
            <div className="absolute left-[-2px] md:left-0 top-24 bottom-32 w-[1px] bg-white/10 hidden md:block"></div>

            {CATEGORIES.map((category, idx) => (
              <motion.div
                key={category.title}
                onViewportEnter={() => setActiveCategory(idx)}
                viewport={{ margin: "-40% 0px -40% 0px" }} // Triggers when element is roughly in middle of screen
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`w-full bg-white/5 border rounded-3xl p-6 md:p-8 backdrop-blur-sm transition-all duration-700 relative
                  ${activeCategory === idx ? 'opacity-100 scale-100 border-white/20 shadow-[0_10px_40px_rgba(255,255,255,0.05)]' : 'opacity-40 scale-95 border-white/5 shadow-none'}
                `}
              >
                {/* Active Indicator Line on the card itself */}
                <div className={`absolute -left-[1px] top-8 bottom-8 w-[2px] transition-all duration-500 rounded-full
                  ${activeCategory === idx ? 'bg-white shadow-[0_0_10px_white]' : 'bg-transparent'}
                `}></div>

                <h3 className="text-white/90 text-sm md:text-base font-bold tracking-widest uppercase mb-6 border-b border-white/10 pb-4">
                  {category.title}
                </h3>
                
                <div className="grid grid-cols-3 sm:grid-cols-4 md:flex md:flex-wrap gap-4 md:gap-6 justify-center md:justify-start">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.05 }}
                      className="flex flex-col items-center gap-2 group cursor-pointer"
                    >
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center text-white/70 group-hover:text-white group-hover:bg-white/10 group-hover:border-white/30 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] transition-all duration-300">
                        {skill.icon}
                      </div>
                      <span className="text-[10px] font-medium text-white/50 group-hover:text-white/90 transition-colors whitespace-nowrap">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
