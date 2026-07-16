import { motion } from 'framer-motion';
import { DeveloperEcosystem } from '../ui/DeveloperEcosystem';

export const About = () => {
  return (
    <section id="about" className="py-16 border-t border-black/5 mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black mb-6">
            Hey, I'm Farhaz.
          </h2>
          <p className="text-base md:text-lg text-black/70 font-light leading-relaxed mb-6">
            I'm an MCA graduate and Full Stack Developer specializing in ASP.NET Core, React, and SQL Server. I enjoy solving real-world problems through clean code, scalable architectures, and modern web technologies.
          </p>
          <p className="text-base md:text-lg text-black/70 font-light leading-relaxed mb-8">
            Currently learning Docker, Azure, and System Design.
          </p>
          
          <div className="grid grid-cols-2 gap-3 mb-8">
            <div className="bg-black/5 p-4 rounded-xl border border-black/5">
               <h4 className="text-2xl font-black mb-1">10+</h4>
               <p className="text-xs font-medium text-black/60 uppercase tracking-wide">Projects Built</p>
            </div>
            <div className="bg-black/5 p-4 rounded-xl border border-black/5">
               <h4 className="text-2xl font-black mb-1">2+</h4>
               <p className="text-xs font-medium text-black/60 uppercase tracking-wide">Years Learning</p>
            </div>
            <div className="bg-black/5 p-4 rounded-xl border border-black/5">
               <h4 className="text-2xl font-black mb-1">200+</h4>
               <p className="text-xs font-medium text-black/60 uppercase tracking-wide">DSA Problems Solved</p>
            </div>
            <div className="bg-black/5 p-4 rounded-xl border border-black/5">
               <h4 className="text-2xl font-black mb-1">5+</h4>
               <p className="text-xs font-medium text-black/60 uppercase tracking-wide">Tech Mastered</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative w-full max-w-md mx-auto lg:max-w-none"
        >
          <DeveloperEcosystem />
        </motion.div>
      </div>
    </section>
  );
};
