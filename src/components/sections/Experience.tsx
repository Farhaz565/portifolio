import { motion } from 'framer-motion';

const EXPERIENCES = [
  {
    role: 'Senior Full Stack Developer',
    company: 'Tech Innovators Inc.',
    period: '2023 - Present',
    description: 'Leading the development of highly scalable enterprise applications using React and .NET Core. Architecting microservices and improving system performance by 40%.',
  },
  {
    role: 'Backend Developer (.NET)',
    company: 'FinTech Solutions',
    period: '2020 - 2023',
    description: 'Designed and implemented secure financial APIs. Integrated third-party payment gateways and managed PostgreSQL databases for thousands of concurrent users.',
  },
  {
    role: 'Frontend Web Developer',
    company: 'Creative Agency',
    period: '2018 - 2020',
    description: 'Built interactive, animated, and fully responsive web experiences for high-profile clients using React, GSAP, and Tailwind CSS.',
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32">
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
        
        <div className="lg:col-span-8 flex flex-col gap-12">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group border-b border-black/10 pb-12 last:border-0 last:pb-0"
            >
              <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4 gap-2">
                <h3 className="text-2xl font-bold text-black group-hover:text-black/70 transition-colors">
                  {exp.role}
                </h3>
                <span className="text-black/50 font-mono text-sm tracking-widest uppercase">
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
    </section>
  );
};
