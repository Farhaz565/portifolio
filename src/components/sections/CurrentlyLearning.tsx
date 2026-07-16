import { motion } from 'framer-motion';

const LEARNING_ITEMS = [
  'Docker',
  'Azure',
  'System Design',
  'Microservices',
  'Linux Administration'
];

export const CurrentlyLearning = () => {
  return (
    <section className="py-12">
      <div className="flex flex-col md:flex-row items-center justify-between bg-black text-[#F4F2EE] rounded-[32px] p-8 md:p-12">
        <div className="w-full md:w-1/3 mb-8 md:mb-0">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Currently Learning
          </h2>
          <p className="text-white/60 font-light text-lg">
            Continuous growth is part of the journey. Here is what I am focusing on right now.
          </p>
        </div>
        
        <div className="w-full md:w-2/3 flex flex-wrap justify-start md:justify-end gap-3 md:gap-4">
          {LEARNING_ITEMS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="px-6 py-3 bg-white/10 rounded-full border border-white/5 flex items-center gap-2 hover:bg-white/20 transition-colors"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="font-medium text-sm md:text-base">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
