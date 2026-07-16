import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const TOOLS = [
  { name: 'ChatGPT', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M22.28 10.73c.12-.5.17-1.02.17-1.54 0-4.04-3.29-7.32-7.32-7.32-2.18 0-4.2.98-5.54 2.53C8.42 3.65 7.15 3.19 5.8 3.19 1.76 3.19-1.53 6.47-1.53 10.51c0 .52.06 1.05.18 1.55C-1.46 12.63-1.53 13.25-1.53 13.88c0 4.04 3.29 7.32 7.32 7.32 2.18 0 4.2-.98 5.54-2.53 1.17.75 2.45 1.22 3.79 1.22 4.04 0 7.32-3.29 7.32-7.32 0-.52-.06-1.05-.18-1.55zm-14.94 8.76c-2.92 0-5.29-2.38-5.29-5.29 0-1.78 1.01-3.32 2.53-4.2.22-.13.48-.2.74-.2h9.72c.48 0 .86.39.86.86 0 .48-.39.86-.86.86H4.82c-.88 0-1.59.71-1.59 1.59 0 2.22 1.8 4.03 4.03 4.03h6.61c.48 0 .86.39.86.86 0 .48-.39.86-.86.86H7.34zm2.18-8.24h8.34c.88 0 1.59-.71 1.59-1.59 0-2.22-1.8-4.03-4.03-4.03h-2.16c-1.12 0-2.14.45-2.88 1.18-.74.74-1.18 1.76-1.18 2.88 0 .48.39.86.86.86.48 0 .86-.39.86-.86 0-.66.27-1.25.7-1.68.43-.43 1.02-.7 1.68-.7h-2.16c1.33 0 2.41 1.08 2.41 2.41 0 .53-.19 1.01-.5 1.41h-7.85c-.48 0-.86.39-.86.86 0 .48.39.86.86.86zm10.74 3.73H10.5c-.88 0-1.59.71-1.59 1.59 0 2.22 1.8 4.03 4.03 4.03h2.16c1.12 0 2.14-.45 2.88-1.18.74-.74 1.18-1.76 1.18-2.88 0-.48-.39-.86-.86-.86-.48 0-.86.39-.86.86 0 .66-.27 1.25-.7 1.68-.43.43-1.02.7-1.68.7h-2.16c-1.33 0-2.41-1.08-2.41-2.41 0-.53.19-1.01.5-1.41h7.85c.48 0 .86-.39.86-.86 0-.48-.39-.86-.86-.86z"/></svg> },
  { name: 'Claude', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.5 14H7.5v-2h9v2zm0-4H7.5V10h9v2z"/></svg> },
  { name: 'Gemini', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M11 2L8.5 8.5 2 11l6.5 2.5L11 20l2.5-6.5L20 11l-6.5-2.5L11 2zm8 11l-1.5 4.5L13 19l4.5 1.5L19 25l1.5-4.5L25 19l-4.5-1.5L19 13z"/></svg> },
  { name: 'Cursor', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M5.5 2.5L21.5 11l-8 2-3 8-5-18.5z"/></svg> },
  { name: 'GitHub Copilot', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M11.996 2.001c-5.522 0-9.999 4.477-9.999 9.999 0 4.417 2.865 8.166 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.001c0-5.522-4.477-9.999-10.004-9.999z"/></svg> },
  { name: 'Vercel', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2L2 21h20L12 2z"/></svg> },
  { name: 'Bolt', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg> },
  { name: 'Lovable', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg> },
  { name: 'React', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M11.95 1.93a10 10 0 00-6.15 6.15A9.97 9.97 0 004 12c0 1.38.28 2.69.77 3.85A10 10 0 008.62 20c.66.42 1.37.77 2.12 1.05.39.14.8.27 1.21.37a9.92 9.92 0 004.91-.48c1.23-.48 2.33-1.18 3.27-2.07a10 10 0 002.8-4.9c.1-.42.17-.85.22-1.28.05-.44.05-.88 0-1.32a9.9 9.9 0 00-.7-3.46 9.97 9.97 0 00-1.85-3.05 10 10 0 00-4.66-2.92A9.92 9.92 0 0012 1.93zm0 2.14c1.1 0 2.14.2 3.1.58A7.8 7.8 0 0118.73 7.3c.7.9.1.5.3 1.25.1.37.15.75.15 1.15s-.05.78-.15 1.15c-.2.75-.84 1.4-1.52 1.92a7.83 7.83 0 01-2.46 1.33c-.96.3-1.97.46-3 .46s-2.04-.15-3-.46a7.83 7.83 0 01-2.46-1.33 7.8 7.8 0 01-1.52-1.92A3.87 3.87 0 014.9 9.7c0-.4.05-.78.15-1.15.2-.75.84-1.4 1.52-1.92a7.83 7.83 0 012.46-1.33c.96-.3 2-.45 3.02-.45h-.1zM12 10a2 2 0 100 4 2 2 0 000-4z"/></svg> },
  { name: 'ASP.NET Core', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg> },
  { name: 'Docker', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M13.98 10.85H22l-1.34 2.87c-.52 1.13-1.43 1.98-2.6 2.4l-12.8 4.7c-.58.21-1.2.27-1.8.18L2 20.8V12l4-1.47 7.98-2.93v3.25zm-2.03-5.2h2v2h-2v-2zm-3 0h2v2h-2v-2zm-3 0h2v2H5.95v-2zM8.95 2.65h2v2h-2v-2zm3 0h2v2h-2v-2z"/></svg> },
  { name: 'GitHub', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/></svg> },
  { name: 'VS Code', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M17.8 2.2L12 6l-3.2-2.4L2 6v12l6.8 2.4L12 18l5.8 3.8 4.2-2V4.2l-4.2-2zM4 16.2V7.8L7.2 9l-3.2 2.4-3.2-2.4V16.2zM20 18l-6-3.8V9.8L20 6v12z"/></svg> },
  { name: 'SQL Server', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2C6.48 2 2 3.79 2 6s4.48 4 10 4 10-1.79 10-4-4.48-4-10-4zm0 6c-3.66 0-7.06-1-9-2.67v2.67c0 2.21 4.48 4 10 4s10-1.79 10-4V5.33C21.06 7 17.66 8 12 8zm0 6c-3.66 0-7.06-1-9-2.67v2.67c0 2.21 4.48 4 10 4s10-1.79 10-4v-2.67c-1.94 1.67-5.34 2.67-9 2.67zm0 6c-3.66 0-7.06-1-9-2.67V20c0 2.21 4.48 4 10 4s10-1.79 10-4v-2.67c-1.94 1.67-5.34 2.67-9 2.67z"/></svg> },
  { name: 'Azure', symbol: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M13.06 5.86L4.54 19.32h5.75l2.25-3.64 4.19 6.84 2.73-16.66z"/></svg> }
];

const RINGS = [
  { baseRadius: 180, speed: 1.2, direction: 1 },
  { baseRadius: 260, speed: 0.8, direction: -1 },
  { baseRadius: 340, speed: 0.5, direction: 1 },
];

export const DeveloperEcosystem = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();
  const requestRef = useRef<number>(0);
  const timeRef = useRef(0);
  const [scale, setScale] = useState(1);
  
  // Parallax state
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    // Dynamic scale based on container size
    const updateScale = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      // 800px is the ideal width for 340px outer radius to fit comfortably with padding
      setScale(Math.min(1, width / 750));
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const updatePosition = () => {
      // Smooth mouse interpolation
      mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.05;
      mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.05;

      // Base time/rotation
      timeRef.current += 0.002;

      itemsRef.current.forEach((el, index) => {
        if (!el) return;

        // Group 15 tools into 3 rings (5 tools per ring)
        const ringIndex = Math.floor(index / 5);
        const itemIndex = index % 5;
        const ring = RINGS[ringIndex];
        
        // Scale radius for mobile responsiveness
        const radius = ring.baseRadius * scale;
        
        // Calculate spread angle (evenly distribute 5 items)
        const spreadAngle = (itemIndex / 5) * Math.PI * 2;
        
        // Calculate rotation angle
        const rotationAngle = timeRef.current * ring.speed * ring.direction;
        const currentAngle = rotationAngle + spreadAngle;

        // Add mouse parallax (parallax effect increases for outer rings)
        const parallaxFactor = 15 + (ringIndex * 10);
        const parallaxX = mouse.current.x * parallaxFactor;
        const parallaxY = mouse.current.y * parallaxFactor;

        // Subtle floating animation (bobbing up and down)
        const floatY = Math.sin(timeRef.current * 20 + index) * 5;

        // Calculate final 2D position
        const x = Math.cos(currentAngle) * radius + parallaxX;
        const y = Math.sin(currentAngle) * radius + parallaxY + floatY;
        
        // Apply transformation to direct DOM node for max performance
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });

      requestRef.current = requestAnimationFrame(updatePosition);
    };

    requestRef.current = requestAnimationFrame(updatePosition);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [shouldReduceMotion, scale]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouse.current.targetX = x;
    mouse.current.targetY = y;
  };

  const handleMouseLeave = () => {
    mouse.current.targetX = 0;
    mouse.current.targetY = 0;
  };

  return (
    <div 
      className="relative w-full aspect-square md:aspect-auto md:h-[450px] lg:h-[550px] rounded-[32px] bg-[#0a0a0a] overflow-hidden flex items-center justify-center border border-white/5 shadow-2xl"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dark dotted grid background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      
      {/* Soft Glow Behind Center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      {/* Thin Glowing Orbital Paths */}
      {RINGS.map((ring, idx) => {
        const diam = ring.baseRadius * 2 * scale;
        return (
          <div 
            key={idx}
            className="absolute rounded-full border border-white/10 pointer-events-none"
            style={{ width: `${diam}px`, height: `${diam}px` }}
          />
        );
      })}

      {/* Glassmorphism Center Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center justify-center p-6 bg-black/40 backdrop-blur-2xl rounded-[28px] border border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.03)] cursor-default hover:border-white/30 transition-colors"
      >
        <div className="w-20 h-20 mb-3 bg-white/5 rounded-full flex items-center justify-center overflow-hidden border border-white/20 shadow-2xl">
          <img src="/farhaz.jpg" alt="Farhaz" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
        </div>
        <h3 className="text-white font-bold text-lg whitespace-nowrap tracking-tight">Tools I Build With</h3>
        <p className="text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase mt-1">AI • Full Stack • Cloud</p>
      </motion.div>

      {/* Orbiting Icons */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {TOOLS.map((tool, idx) => (
          <div
            key={idx}
            ref={(el) => { itemsRef.current[idx] = el; }}
            className="absolute flex items-center justify-center group pointer-events-auto cursor-pointer"
          >
            {/* Tooltip */}
            <div className="absolute -top-10 opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-300 px-4 py-1.5 bg-white text-black text-xs font-bold rounded-lg whitespace-nowrap shadow-xl pointer-events-none z-20">
              {tool.name}
            </div>
            
            {/* Icon Bubble with Soft Glow */}
            <div className="w-12 h-12 bg-black/80 rounded-full border border-white/10 flex items-center justify-center text-white/70 font-mono text-xs font-bold group-hover:scale-[1.1] group-hover:bg-white group-hover:text-black group-hover:border-white group-hover:shadow-[0_0_25px_rgba(255,255,255,0.5)] transition-all duration-300 backdrop-blur-md z-30 relative shadow-[0_0_15px_rgba(255,255,255,0.05)]">
              {tool.symbol}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
