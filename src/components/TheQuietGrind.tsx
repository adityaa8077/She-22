'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function TheQuietGrind() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const grindSteps = [
    {
      title: "The Silent Foundation",
      copy: "Success isn't just the final destination; it's the quiet battles fought away from the spotlight.",
      image: "/images/ayushi2.jpeg",
      label: "SILENT STRENGTH"
    },
    {
      title: "Building the Core",
      copy: "Behind every seamless system and every world-changing product is a foundation of relentless grind.",
      image: "/images/ayushi3.jpeg",
      label: "THE DEV GRIND"
    },
    {
      title: "Architecting Success",
      copy: "The impossible deadlines and the quiet resilience you show right now are writing the source code of your success. You don't just study the architecture; you are building it.",
      image: "/images/ayushi4.jpeg",
      label: "THE VISION"
    }
  ];

  return (
    <section
      id="quiet-grind"
      ref={ref}
      className="relative min-h-screen py-24 px-6 bg-gradient-to-b from-netflixBlack via-deepBlack to-netflixBlack"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <h2 className="font-playfair text-5xl md:text-7xl font-bold mb-6 gold-gradient">
            The Quiet Grind
          </h2>
          <p className="font-cormorant text-2xl md:text-3xl text-softIvory/70 italic max-w-3xl mx-auto">
            What happens in the dark writes the source code of the future.
          </p>
          <div className="w-[100px] h-[2px] bg-gradient-to-r from-transparent via-warmGold to-transparent mx-auto mt-8"></div>
        </motion.div>

        {/* Staggered Blocks */}
        <div className="space-y-32">
          {grindSteps.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={index}
                className="grid md:grid-cols-2 gap-16 items-center"
              >
                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className={`relative ${!isEven ? 'md:order-2' : ''}`}
                >
                  <div className="relative w-full h-[450px] md:h-[550px] rounded-lg overflow-hidden shadow-2xl border border-warmGold/10 group">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-deepBlack/80 via-transparent to-transparent"></div>
                    
                    {/* Label Badge */}
                    <div className="absolute bottom-6 left-6 glass rounded px-4 py-2 border border-warmGold/20">
                      <p className="font-inter text-xs tracking-widest text-warmGold font-semibold uppercase">{step.label}</p>
                    </div>
                  </div>
                  
                  {/* Subtle golden background glow */}
                  <div className="absolute -inset-4 bg-gradient-radial from-warmGold/5 to-transparent blur-3xl -z-10 rounded-lg"></div>
                </motion.div>

                {/* Text Content */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
                  className={`space-y-6 ${!isEven ? 'md:order-1' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-playfair text-4xl font-extrabold text-warmGold">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-warmGold to-transparent"></div>
                  </div>

                  <h3 className="font-playfair text-3xl md:text-4xl font-bold text-softIvory">
                    {step.title}
                  </h3>

                  <p className="font-inter text-lg md:text-xl text-softIvory/80 leading-relaxed">
                    {step.copy}
                  </p>

                  <div className="section-divider mt-8"></div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
