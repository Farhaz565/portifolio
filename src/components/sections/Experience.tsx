import { motion } from 'framer-motion';

const EXPERIENCES = [
  {
    role: '.Net Developer Intern',
    company: 'Augurs Technologies Pvt ltd Lucknow',
    period: 'Feb 2026 - Present',
    description: 'Developed scalable web applications using ASP.NET Core, C#, and MVC. Built RESTful APIs with JWT authentication and role-based authorization. Optimized database operations using Entity Framework Core and SQL Server, and implemented Clean Architecture principles.',
  },
  {
    role: 'Full Stack Developer',
    company: 'Independent Projects & Self-Learning',
    period: '2023 – Present',
    description: 'Designed and developed full-stack web applications using ASP.NET Core, React, and SQL Server. Built real-world projects including an Employee Management System, Real-Time Stock Analyzer, AI Recommendation System, and Task Management Application. Implemented REST APIs, JWT authentication, role-based authorization, and clean architecture principles while continuously improving software engineering and problem-solving skills.',
  },
  {
    role: 'Master of Computer Applications (MCA)',
    company: 'Integral University, Lucknow',
    period: '2023 – 2025',
    description: 'Pursuing a Master\'s degree in Computer Applications with a focus on software engineering, data structures and algorithms, databases, and full-stack web development. Maintaining a CGPA of 9.3.',
  },
  {
    role: 'Self-Learning & Technical Growth',
    company: 'Continuous Learning Journey',
    period: '2021 – Present',
    description: 'Gained hands-on experience with C#, JavaScript, React, ASP.NET Core, SQL Server, Linux, Docker, and Cloud platforms (AWS, Azure) through personal projects, online learning, and practical implementation.',
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-16">
      <div className="mb-20">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-6">
          Experience
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="text-xl text-black/60 font-light leading-relaxed lg:sticky lg:top-32">
            A proven track record of delivering high-quality digital solutions across various industries, from creative agencies to enterprise SaaS platforms.
          </p>
        </div>
        
        <div className="lg:col-span-8 relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-black/10"></div>
          
          <div className="flex flex-col gap-16">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
                className="relative pl-8 md:pl-24"
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-5px] md:left-[27px] top-1.5 w-3 h-3 rounded-full bg-black border-[3px] border-[#F4F2EE] shadow-[0_0_0_4px_rgba(0,0,0,0.1)]"></div>
                
                <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2 gap-2">
                  <h3 className="text-2xl font-bold text-black">
                    {exp.role}
                  </h3>
                  <span className="text-black/50 font-mono text-sm tracking-widest uppercase md:shrink-0">
                    {exp.period}
                  </span>
                </div>
                <p className="text-lg text-black/70 font-medium mb-4">
                  {exp.company}
                </p>
                <p className="text-black/60 font-light leading-relaxed max-w-2xl">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
