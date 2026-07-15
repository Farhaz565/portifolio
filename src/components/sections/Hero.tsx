import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate,
    useSpring,
} from "framer-motion";

export const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax effects for the 3 middle images
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -50]);

const mouseX = useMotionValue(-500);
const mouseY = useMotionValue(-500);

const smoothX = useSpring(mouseX, {
  stiffness: 150,
  damping: 30,
});

const smoothY = useSpring(mouseY, {
  stiffness: 150,
  damping: 30,
});

const maskImage = useMotionTemplate`
radial-gradient(
  250px circle at ${smoothX}px ${smoothY}px,
  white 0%,
  rgba(255,255,255,0.8) 35%,
  transparent 70%
)
`;

const handleMouseMove = (
  e: React.MouseEvent<HTMLDivElement>
) => {
  const rect = e.currentTarget.getBoundingClientRect();

  mouseX.set(e.clientX - rect.left);
  mouseY.set(e.clientY - rect.top);
};

const handleMouseLeave = () => {
  mouseX.set(-500);
  mouseY.set(-500);
};
  return (
    <section ref={containerRef} className="pt-32 pb-24 relative overflow-hidden">
      {/* Huge Header */}
 <div
  className="relative text-center mb-16"
  onMouseMove={handleMouseMove}
  onMouseLeave={handleMouseLeave}
>
  {/* Base Text */}
  <h1 className="text-[9vw] md:text-[10vw] font-black tracking-tighter leading-[0.88] text-[#111111] uppercase select-none">
    Software
    <br />
    Engineer
  </h1>

  {/* Video Reveal */}
  <motion.div
    className="absolute inset-0"
    style={{
      WebkitMaskImage: maskImage,
      maskImage,
    }}
  >
    <div className="relative flex justify-center">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/fvideo.mp4" type="video/mp4" />
      </video>

      <h1
        className="
          text-[9vw]
          md:text-[10vw]
          font-black
          tracking-tighter
          leading-[0.88]
          uppercase
          text-transparent
          select-none
        "
        style={{
          WebkitTextStroke: "0px transparent",
        }}
      >
        Software
        <br />
        Engineer
      </h1>
    </div>
  </motion.div>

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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-24 px-4 md:px-12 relative min-h-[600px]">
        {/* Left Col */}
        <div className="flex flex-col justify-between h-full relative z-10">
          <div className="text-4xl md:text-5xl font-bold tracking-tighter-max mb-12">©2026</div>
          <div>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter-max mb-6">Hey!</h2>
            <p className="text-lg font-medium max-w-[280px] leading-relaxed">
              I'm Farhaz Ahmad, a builder based in India, currently working on high-quality web applications and scalable backends.
            </p>
          </div>
        </div>

        {/* Center Col - The 3 overlapping images */}
        <div className="relative h-[400px] lg:h-[600px] flex justify-center items-center mt-12 lg:mt-0">
          {/* Top image */}
          <motion.div style={{ y: y1 }} className="absolute top-0 w-[180px] h-[240px] md:w-[220px] md:h-[300px] rounded-[30px] overflow-hidden z-30 bg-[#111111] shadow-2xl border border-white/10">
             <img src="/farhaz.jpg" className="w-full h-full object-cover object-top" alt="Farhaz Ahmad" />
          </motion.div>
          {/* Middle image - user's photo with dark tint overlay */}
          <motion.div style={{ y: y2 }} className="absolute top-[20%] right-0 lg:right-[-10%] w-[120px] h-[360px] md:w-[140px] md:h-[420px] rounded-full overflow-hidden z-20 shadow-2xl border border-white/10 bg-[#1a0a0a]">
             <img src="/farhaz.jpg" className="w-full h-full object-cover object-top opacity-70 grayscale" alt="Farhaz Ahmad" />
             <div className="absolute inset-0 bg-red-900/40 mix-blend-multiply" />
          </motion.div>
          {/* Bottom image */}
          <motion.div style={{ y: y3 }} className="absolute bottom-0 w-[240px] h-[160px] md:w-[320px] md:h-[200px] rounded-[30px] overflow-hidden z-10 bg-[#111111] shadow-2xl">
            <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-60" alt="Workspace" />
          </motion.div>
        </div>

        {/* Right Col */}
        <div className="flex flex-col justify-between h-full text-right relative z-10 mt-12 lg:mt-0">
          <div className="text-sm font-bold tracking-widest uppercase mb-12">
            /CREATING SINCE 2020
          </div>
          <div className="text-left md:text-right mt-auto">
            <p className="text-sm md:text-base font-medium max-w-[320px] ml-auto leading-relaxed mb-6">
              I'm a software engineer and Framer creator with a strong focus on building modern, scalable, and conversion-driven web experiences.
            </p>
            <p className="text-sm md:text-base font-medium max-w-[320px] ml-auto leading-relaxed mb-8">
              Over the years, I've created and shipped SaaS products and Framer templates used by global customers, helping them launch faster.
            </p>
            <a href="#" className="inline-flex items-center gap-2 font-bold border-b-2 border-[#111111] pb-1 hover:opacity-60 transition-opacity">
              Get Started <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
