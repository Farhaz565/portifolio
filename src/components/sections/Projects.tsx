import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const MOCK_PROJECTS = [
  {
    title: 'E-Commerce Platform',
    category: 'Full Stack Development',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop',
    color: '#0D5F46',
  },
  {
    title: 'SaaS Dashboard',
    category: 'Web Application',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    color: '#34298A',
  },
  {
    title: 'AI Design Tool',
    category: 'Frontend & Design',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop',
    color: '#C0392B',
  },
  {
    title: 'Social Scheduler',
    category: 'Full Stack Development',
    image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=1974&auto=format&fit=crop',
    color: '#2563EB',
  },
  {
    title: 'Finance Tracker',
    category: '.NET Backend',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop',
    color: '#1A1A2E',
  },
];

const CARD_WIDTH = 320;
const CARD_GAP = 20;

export const Projects = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const totalCards = MOCK_PROJECTS.length;

  const scrollTo = (index: number) => {
    const clamped = Math.max(0, Math.min(index, totalCards - 1));
    setActiveIndex(clamped);
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: clamped * (CARD_WIDTH + CARD_GAP),
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    if (trackRef.current) {
      const scrollLeft = trackRef.current.scrollLeft;
      const index = Math.round(scrollLeft / (CARD_WIDTH + CARD_GAP));
      setActiveIndex(index);
    }
  };

  return (
    <section id="projects" className="py-24 overflow-hidden">
      {/* Header */}
      <div className="flex items-end justify-between mb-10 gap-4 px-0">
        <h2 className="text-5xl md:text-6xl font-bold tracking-tighter-max leading-none">
          Featured<br />Projects
        </h2>
        <div className="flex items-center gap-3">
          {/* Prev arrow */}
          <button
            onClick={() => scrollTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            className="w-11 h-11 rounded-full border border-black/15 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
          </button>
          {/* Next arrow */}
          <button
            onClick={() => scrollTo(activeIndex + 1)}
            disabled={activeIndex === totalCards - 1}
            className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center hover:bg-black/70 transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <a
            href="#"
            className="hidden md:flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest hover:opacity-50 transition-opacity ml-2"
          >
            View All
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </a>
        </div>
      </div>

      {/* Scrollable track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-5 overflow-x-auto pb-6 cursor-grab active:cursor-grabbing select-none"
        style={{
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {/* leading spacer */}
        <div className="shrink-0 w-0" />

        {MOCK_PROJECTS.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            style={{ scrollSnapAlign: 'start', minWidth: CARD_WIDTH, maxWidth: CARD_WIDTH }}
            className="shrink-0 group"
          >
            {/* Image Card */}
            <div
              className="w-full rounded-[22px] overflow-hidden relative mb-4 flex items-center justify-center transition-transform duration-500 group-hover:scale-[0.98]"
              style={{ backgroundColor: project.color, aspectRatio: '3/2', padding: '20px' }}
            >
              <img
                src={project.image}
                alt={project.title}
                draggable={false}
                className="w-[85%] h-[75%] object-cover rounded-lg shadow-xl transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Meta */}
            <div className="px-1">
              <h3 className="text-xl font-bold tracking-tight mb-0.5">{project.title}</h3>
              <p className="text-black/50 text-sm font-medium">{project.category}</p>
            </div>
          </motion.div>
        ))}

        {/* trailing spacer */}
        <div className="shrink-0 w-4" />
      </div>

      {/* Dot indicators */}
      <div className="flex items-center gap-2 mt-4 pl-1">
        {MOCK_PROJECTS.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`transition-all duration-300 rounded-full ${
              i === activeIndex
                ? 'w-6 h-2 bg-black'
                : 'w-2 h-2 bg-black/20 hover:bg-black/40'
            }`}
          />
        ))}
      </div>

      {/* hide scrollbar for webkit */}
      <style>{`.overflow-x-auto::-webkit-scrollbar { display: none; }`}</style>
    </section>
  );
};
