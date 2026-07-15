import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TESTIMONIALS = [
  {
    quote:
      "Farhaz completely changed how I approach building web apps. The code is not just clean, it's structured in a way that makes scaling so much easier.",
    name: 'Yakoub Kashmiri',
    role: 'Marketing Director',
    avatar: 'https://i.pravatar.cc/150?img=11',
  },
  {
    quote:
      "I've worked with dozens of developers, but Farhaz stands out. Everything feels intentional, from the architecture to the smallest UI interactions.",
    name: 'Daniel K.',
    role: 'Indie Maker',
    avatar: 'https://i.pravatar.cc/150?img=14',
  },
  {
    quote:
      "Farhaz saved me weeks of work. I was able to launch my platform in record time, and it still looks and feels fully custom.",
    name: 'Mark M.',
    role: 'Startup Founder',
    avatar: 'https://i.pravatar.cc/150?img=15',
  },
  {
    quote:
      "The quality is insane. Clean structure, smooth animations, and super easy to maintain. It feels like a premium product from start to finish.",
    name: 'Omar H.',
    role: 'Frontend Developer',
    avatar: 'https://i.pravatar.cc/150?img=17',
  },
];

const TestimonialCard = ({ testimonial, index }: { testimonial: typeof TESTIMONIALS[0]; index: number }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#111111] text-[#F4F2EE] rounded-[28px] p-8 flex flex-col justify-between min-h-[320px] hover:scale-[1.02] transition-transform duration-500"
    >
      <p className="text-base md:text-lg font-medium leading-relaxed flex-1">
        "{testimonial.quote}"
      </p>
      <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/10">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover grayscale"
        />
        <div>
          <p className="font-bold text-sm">{testimonial.name}</p>
          <p className="text-white/40 text-sm">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
};

export const Testimonials = () => {
  return (
    <section className="py-24">
      <h2 className="text-6xl md:text-8xl font-bold tracking-tighter-max mb-16">
        Testimonials
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard key={i} testimonial={t} index={i} />
        ))}
      </div>
    </section>
  );
};
