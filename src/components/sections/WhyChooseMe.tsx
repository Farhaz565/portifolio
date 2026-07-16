import { motion } from 'framer-motion';

const REASONS = [
  {
    title: 'Full Stack Development',
    description: 'Building scalable and secure web applications from end to end using modern technologies.'
  },
  {
    title: 'Problem Solving',
    description: 'Strong understanding of Data Structures and Algorithms and software engineering fundamentals.'
  },
  {
    title: 'Clean Architecture',
    description: 'Writing maintainable, production-ready code separated by logical boundaries.'
  },
  {
    title: 'Client-First Approach',
    description: 'Clear communication and commitment to delivering quality work that solves real business needs.'
  }
];

export const WhyChooseMe = () => {
  return (
    <section id="why-choose-me" className="py-12 bg-[#F5F5F7] text-black rounded-[40px] px-8 md:px-12 my-12 border border-black/5">
      <div className="mb-16">
         <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-black/90">
           Why Choose Me
         </h2>
         <p className="text-xl text-black/60 max-w-2xl font-light">
           My core values and technical principles that ensure project success.
         </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {REASONS.map((reason, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="p-8 rounded-[24px] bg-white border border-black/[0.04] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[200px]"
          >
             {/* Icon Placeholder for future Testimonial Avatar */}
             <div className="w-12 h-12 bg-black/10 rounded-full mb-6 flex items-center justify-center text-black">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
             </div>
             
             <div>
               <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
               <p className="text-black/60 leading-relaxed font-light">{reason.description}</p>
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
