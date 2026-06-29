'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function HeartBehindBrilliance() {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section
      id="heart-behind-brilliance"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-24 px-6 bg-gradient-to-b from-netflixBlack via-deepBlack to-netflixBlack overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-5xl md:text-7xl font-bold mb-6 gold-gradient">
            The Heart Behind the Brilliance
          </h2>
          <p className="font-cormorant text-2xl md:text-3xl text-softIvory/70 italic max-w-3xl mx-auto">
            Intellect is powerful, but warmth is extraordinary.
          </p>
          <div className="w-[100px] h-[2px] bg-gradient-to-r from-transparent via-warmGold to-transparent mx-auto mt-6"></div>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-12 items-center">
          {/* Visual Asset (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="md:col-span-5 relative"
          >
            <div className="relative w-full h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-2xl border border-warmGold/20">
              <Image
                src="/images/ayushi6.jpeg"
                alt="Ayushi - Pure Heart"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Ambient golden aura */}
            <div className="absolute -inset-4 bg-gradient-radial from-warmGold/10 to-transparent blur-2xl -z-10 rounded-lg"></div>
          </motion.div>

          {/* Letter Content (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
            className="md:col-span-7 relative"
          >
            {/* Decorative quotation marks */}
            <div className="absolute -top-12 -left-6 text-9xl text-warmGold/10 font-cormorant select-none">“</div>
            <div className="absolute -bottom-16 -right-6 text-9xl text-warmGold/10 font-cormorant select-none">”</div>

            <div className="glass rounded-lg p-10 md:p-12 border border-warmGold/20 relative shadow-2xl space-y-6">
              {/* Introduction quote */}
              <p className="font-cormorant text-2xl md:text-3xl text-warmGold font-medium italic leading-relaxed border-b border-warmGold/15 pb-6">
                "For all your fierce ambition and brilliant logic, what truly makes you extraordinary is your heart."
              </p>

              {/* Letter body */}
              <div className="space-y-6 font-inter text-base md:text-lg text-softIvory/90 leading-relaxed">
                <p className="font-playfair text-xl md:text-2xl text-softIvory font-semibold">
                  To the most beautiful soul,
                </p>

                <p>
                  We talk a lot about your goals, your grind, and the incredible future waiting for you at Google. But today, I want to celebrate the person you are behind the screen. In a world that constantly demands us to be tough, you have never lost your warmth, your pure heart, or your endless kindness.
                </p>

                <p>
                  You have this rare, quiet grace about you. You care deeply, you love unconditionally, and you bring so much light into the lives of everyone lucky enough to know you. Your empathy is just as powerful as your intellect, and that is a combination that can't be taught.
                </p>
              </div>

              {/* Decorative accent */}
              <div className="pt-4 flex justify-center md:justify-start">
                <span className="text-4xl">🌻</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
