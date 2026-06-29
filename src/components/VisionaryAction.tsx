'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function VisionaryAction() {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section
      id="visionary-action"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-24 px-6 bg-gradient-to-b from-deepBlack via-netflixBlack to-deepBlack"
    >
      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="font-playfair text-5xl md:text-7xl font-bold mb-6 gold-gradient">
            A Visionary in Action
          </h2>
          <p className="font-cormorant text-2xl md:text-3xl text-softIvory/70 italic max-w-3xl mx-auto">
            Intellect, execution, and the courage to build what matters.
          </p>
          <div className="w-[100px] h-[2px] bg-gradient-to-r from-transparent via-warmGold to-transparent mx-auto mt-6"></div>
        </motion.div>

        {/* Content Layout */}
        <div className="grid md:grid-cols-12 gap-12 items-center">
          {/* Portrait Image (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="md:col-span-5 relative"
          >
            <div className="relative w-full h-[450px] md:h-[550px] rounded-lg overflow-hidden shadow-2xl border border-warmGold/20">
              <Image
                src="/images/ayushi3.jpeg"
                alt="Ayushi - Visionary in Action"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Ambient golden aura */}
            <div className="absolute -inset-4 bg-gradient-radial from-warmGold/10 to-transparent blur-2xl -z-10 rounded-lg"></div>
          </motion.div>

          {/* Appreciation Message (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
            className="md:col-span-7 space-y-8"
          >
            <div className="glass rounded-lg p-8 md:p-10 border border-warmGold/20 shadow-2xl relative">
              {/* Quotation mark decoration */}
              <div className="absolute -top-10 -left-4 text-8xl text-warmGold/10 font-cormorant select-none">“</div>
              
              <h3 className="font-playfair text-2xl md:text-3xl font-semibold text-warmGold mb-6">
                Exceptional Intellect & Drive
              </h3>

              <div className="space-y-6 font-inter text-base md:text-lg text-softIvory/90 leading-relaxed">
                <p>
                  True brilliance isn't just about solving logic puzzles; it's about having the vision to see what is possible and the execution to make it real. Your dedication to your craft and your capability to simplify complex problems are inspiring.
                </p>
                <p>
                  Watching you navigate engineering challenges with logic, curiosity, and absolute focus is a testament to the Google-caliber mind you possess. You are paving your path to the very top, showing exactly what happens when raw talent meets dedicated execution.
                </p>
              </div>

              <div className="section-divider mt-8"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
