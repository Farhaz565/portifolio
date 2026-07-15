import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const DEV_TEXT = `Building scalable systems. Writing clean code. Designing intuitive interfaces. Crafting RESTful APIs. Architecting microservices. Optimizing database queries. Deploying to the cloud. Shipping products that matter.`;

export const ImmersiveText = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Animate in as section enters center, fade out as it leaves
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0.15, 0.6, 1, 0.6, 0.15]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0.94, 0.97, 1, 0.97, 0.94]
  );
  const blur = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [6, 2, 0, 2, 6]
  );
  const letterSpacing = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ['0.02em', '-0.01em', '0.02em']
  );

  return (
    <section
      ref={ref}
      className="relative py-40 flex items-center justify-center min-h-[80vh] overflow-hidden"
    >
      {/* Subtle background grain */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" 
        style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 512 512\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'1\'/%3E%3C/svg%3E")'}}
      />

      <div className="max-w-5xl mx-auto px-4 md:px-8 text-center">
        <motion.div
          style={{ opacity, scale, letterSpacing }}
          className="flex flex-col gap-2"
        >
          {/* Small label */}
          <motion.p
            style={{ opacity }}
            className="text-sm font-bold tracking-widest uppercase text-black/40 mb-8"
          >
            From idea to launch
          </motion.p>

          <motion.p
            style={{
              filter: useTransform(blur, (v) => `blur(${v}px)`),
            }}
            className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-black leading-[1.15]"
          >
            {DEV_TEXT.split('. ').map((sentence, i) => (
              <span key={i} className="inline">
                <span>{sentence.trim()}</span>
                {i < DEV_TEXT.split('. ').length - 1 && (
                  <span className="text-black/25">. </span>
                )}
              </span>
            ))}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
