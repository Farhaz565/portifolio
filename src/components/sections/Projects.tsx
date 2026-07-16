import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PROJECTS = [
  {
    title: 'AI Personalized Recommendation System for E-Commerce',
    category: 'Machine Learning & Web',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    description: 'Developed an AI-driven recommendation engine to provide personalized product suggestions based on user behavior and preferences. Implemented collaborative, content-based, and hybrid filtering models to improve recommendation quality.',
    tech: ['Python', 'Flask', 'HTML/CSS/JS', 'Bootstrap', 'Machine Learning'],
    challenges: 'Balancing the trade-off between content-based and collaborative filtering to avoid the cold-start problem.',
    architecture: 'Built an interactive web application for generating and visualizing recommendations in real time using Flask and ML models trained via Google Colab.',
    github: 'https://github.com/Farhaz565',
    demo: '#',
    caseStudy: '#case-studies',
    color: '#0D5F46',
  },
  {
    title: 'Inventory Management System',
    category: 'Enterprise Web Application',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop',
    description: 'Developed a full-stack inventory management system to automate stock tracking, order processing, and product management operations. Engineered responsive dashboards and optimized database operations.',
    tech: ['ASP.NET Core', 'C#', 'SQL Server', 'EF Core', 'REST APIs', 'JWT', 'Bootstrap'],
    challenges: 'Implementing robust Role-Based Access Control (RBAC) to ensure secure multi-user access across different organizational levels.',
    architecture: 'Designed secure RESTful APIs with JWT authentication. Used Entity Framework Core for optimized database operations.',
    github: 'https://github.com/Farhaz565',
    demo: '#',
    caseStudy: '#case-studies',
    color: '#34298A',
  },
  {
    title: 'Real-Time Chat Application',
    category: 'Real-Time Communications',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop',
    description: 'Developed a real-time messaging platform enabling instant communication with WebSocket technology. Implemented authentication, chat rooms, typing indicators, and live message synchronization.',
    tech: ['React.JS', 'JavaScript', 'HTML/CSS', 'WebSocket API'],
    challenges: 'Managing concurrent WebSocket connections and ensuring seamless message synchronization across active chat rooms.',
    architecture: 'Built a responsive component-based interface using React.JS and integrated WebSocket APIs for instant, bidirectional communication.',
    github: 'https://github.com/Farhaz565',
    demo: '#',
    caseStudy: '#case-studies',
    color: '#C0392B',
  },
  {
    title: 'Real-Time Stock Analyzer',
    category: 'Financial Dashboard',
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=2070&auto=format&fit=crop',
    description: 'A live dashboard that streams stock market data, allowing users to analyze trends and make informed decisions with real-time charting.',
    tech: ['ASP.NET Core', 'React', 'WebSockets', 'SignalR'],
    challenges: 'Optimizing the React frontend to render hundreds of data point updates per second without dropping frames or causing memory leaks.',
    architecture: 'Utilized SignalR for real-time bi-directional communication. Frontend uses canvas-based charting libraries for high-performance rendering.',
    github: 'https://github.com/Farhaz565',
    demo: '#',
    caseStudy: '#case-studies',
    color: '#1A1A2E',
  }
];

export const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  
  const displayedProjects = showAll ? PROJECTS : PROJECTS.slice(0, 2);

  return (
    <section id="projects" className="py-16">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter-max leading-none mb-4">
          Featured<br />Projects
        </h2>
        <p className="text-lg text-black/60 font-light max-w-2xl">
          A selection of my recent work focusing on scalable architectures, clean code, and solving complex technical challenges.
        </p>
      </div>

      <div className="flex flex-col gap-16">
        <AnimatePresence>
          {displayedProjects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -30, height: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col lg:flex-row gap-6 lg:gap-12 overflow-hidden"
            >
              {/* Image Column */}
              <div className="w-full lg:w-1/2">
                <div 
                  className="w-full aspect-video lg:aspect-[4/3] rounded-[24px] overflow-hidden flex items-center justify-center p-6 sticky top-24"
                  style={{ backgroundColor: project.color }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover rounded-xl shadow-2xl hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>

              {/* Content Column */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center py-2 lg:py-8">
                <span className="text-black/50 font-bold tracking-widest uppercase text-xs mb-3">
                  {project.category}
                </span>
                <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                  {project.title}
                </h3>
                
                <p className="text-base text-black/70 font-light leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-black/40 mb-2">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, j) => (
                      <span key={j} className="px-3 py-1.5 bg-black/5 rounded-full text-xs font-medium text-black/80">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-black/40 mb-2">Challenges</h4>
                    <p className="text-black/70 text-sm leading-relaxed">{project.challenges}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-black/40 mb-2">Architecture</h4>
                    <p className="text-black/70 text-sm leading-relaxed">{project.architecture}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#111111] text-[#F4F2EE] rounded-full font-bold hover:opacity-80 transition-opacity flex items-center gap-2 text-sm"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    className="px-5 py-2.5 bg-black/10 text-black rounded-full font-bold hover:bg-black/20 transition-colors flex items-center gap-2 text-sm"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    Live Demo
                  </a>
                  <a
                    href={project.caseStudy}
                    className="px-5 py-2.5 bg-transparent text-black rounded-full font-bold hover:bg-black/5 transition-colors flex items-center gap-2 text-sm ml-auto border border-black/10"
                  >
                    Case Study
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {PROJECTS.length > 2 && (
        <div className="flex justify-center mt-16 relative z-20">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-4 bg-transparent border border-black/10 text-black rounded-full font-bold hover:bg-black/5 transition-colors flex items-center gap-2 text-sm shadow-sm"
          >
            {showAll ? 'Show Less Projects' : 'View All Projects'}
            <svg
              className={`transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`}
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
        </div>
      )}
    </section>
  );
};
