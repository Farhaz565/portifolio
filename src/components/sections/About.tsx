import { motion } from 'framer-motion';

export const About = () => {
  return (
    <section id="about" className="py-32 border-t border-black/5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-8">
            A blend of logic and <br />
            <span className="text-black/40">visual design.</span>
          </h2>
          <p className="text-xl text-black/70 font-light leading-relaxed mb-6">
            I specialize in bridging the gap between robust backend architectures and beautiful, interactive frontend experiences. With a strong foundation in .NET and modern React, I build digital products that are both technically sound and visually stunning.
          </p>
          <p className="text-xl text-black/70 font-light leading-relaxed mb-10">
            My philosophy revolves around minimalism, performance, and putting the user experience first.
          </p>
          
          <div className="flex gap-4">
            <a href="https://github.com" className="px-6 py-3 bg-black/5 rounded-full hover:bg-black/10 transition-colors text-sm font-medium text-black">GitHub</a>
            <a href="https://linkedin.com" className="px-6 py-3 bg-black/5 rounded-full hover:bg-black/10 transition-colors text-sm font-medium text-black">LinkedIn</a>
            <a href="https://twitter.com" className="px-6 py-3 bg-black/5 rounded-full hover:bg-black/10 transition-colors text-sm font-medium text-black">Twitter</a>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-auto lg:h-full rounded-3xl overflow-hidden bg-black/5"
        >
          <img 
            src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=1974&auto=format&fit=crop" 
            alt="Farhaz Ahmad Workspace" 
            className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-700"
          />
        </motion.div>
      </div>
    </section>
  );
};
