import { motion } from 'framer-motion';

const CASE_STUDIES = [
  {
    title: 'Employee Management System',
    problem: 'The client relied on fragmented spreadsheets to track employee attendance, payroll, and performance, leading to data inconsistency and high administrative overhead.',
    solution: 'Developed a centralized, secure web application providing a single source of truth with automated payroll calculations and role-based access control.',
    architecture: 'Clean Architecture with ASP.NET Core Web API backend. Implemented the Repository Pattern and Unit of Work. React frontend communicating via RESTful endpoints.',
    technologies: ['ASP.NET Core', 'SQL Server', 'Entity Framework', 'React', 'JWT'],
    challenges: 'Designing a robust RBAC (Role-Based Access Control) system that allowed dynamic permission assignment without hardcoding roles into the business logic.',
    results: 'Reduced administrative data entry time by 60% and completely eliminated payroll calculation errors.'
  },
  {
    title: 'Real-Time Stock Analyzer',
    problem: 'Retail investors lacked an affordable, fast, and intuitive dashboard to monitor stock fluctuations in real-time without refreshing pages.',
    solution: 'Built a live dashboard utilizing WebSockets to push market data to the client instantly, visualizing trends through high-performance canvas charts.',
    architecture: 'Event-driven architecture. SignalR Hub on the backend pushes tick data to subscribed clients. React frontend uses memoization and canvas to prevent render blocking.',
    technologies: ['ASP.NET Core', 'SignalR', 'React', 'Redis', 'Canvas API'],
    challenges: 'Handling high-frequency data streams (100+ updates per second) without freezing the browser UI.',
    results: 'Achieved sub-100ms latency for data delivery and maintained a stable 60FPS UI during peak market volatility.'
  }
];

export const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-12 border-t border-black/5">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-6">
          Case Studies
        </h2>
        <p className="text-xl text-black/60 font-light max-w-2xl">
          Deep dives into the problems, solutions, and architectural decisions behind my most significant projects.
        </p>
      </div>

      <div className="flex flex-col gap-16">
        {CASE_STUDIES.map((study, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-black/5 hover:bg-black hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition-all duration-500 rounded-[32px] p-8 md:p-12 border border-black/5 group cursor-default"
          >
            <h3 className="text-3xl font-bold mb-8 text-black group-hover:text-white transition-colors">{study.title}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="flex flex-col gap-6">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-black/40 group-hover:text-white/50 transition-colors mb-2">The Problem</h4>
                  <p className="text-black/70 group-hover:text-white/90 font-light leading-relaxed transition-colors">{study.problem}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-black/40 group-hover:text-white/50 transition-colors mb-2">The Solution</h4>
                  <p className="text-black/70 group-hover:text-white/90 font-light leading-relaxed transition-colors">{study.solution}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-black/40 group-hover:text-white/50 transition-colors mb-2">Architecture</h4>
                  <p className="text-black/70 group-hover:text-white/90 font-light leading-relaxed transition-colors">{study.architecture}</p>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-black/40 group-hover:text-white/50 transition-colors mb-2">Challenges Faced</h4>
                  <p className="text-black/70 group-hover:text-white/90 font-light leading-relaxed transition-colors">{study.challenges}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-black/40 group-hover:text-white/50 transition-colors mb-2">Results Achieved</h4>
                  <p className="text-black/70 group-hover:text-white/90 font-light leading-relaxed transition-colors">{study.results}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-black/40 group-hover:text-white/50 transition-colors mb-3">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {study.technologies.map((tech, tIdx) => (
                      <span key={tIdx} className="px-3 py-1.5 bg-white group-hover:bg-white/10 text-black group-hover:text-white font-medium text-xs rounded-full shadow-sm group-hover:shadow-none transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
