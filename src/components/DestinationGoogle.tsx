'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function DestinationGoogle() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const [showText, setShowText] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const timers = [
      setTimeout(() => setShowText(1), 1000),
      setTimeout(() => setShowText(2), 2500),
      setTimeout(() => setShowText(3), 4000),
    ];

    return () => timers.forEach(clearTimeout);
  }, [inView]);

  return (
    <section
      id="destination-google"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-24 px-6 overflow-hidden bg-deepBlack"
    >
      {/* Animated golden & Google-colored light background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 10% 30%, rgba(66, 133, 244, 0.08) 0%, transparent 50%)', // Google Blue
              'radial-gradient(circle at 90% 70%, rgba(219, 68, 85, 0.08) 0%, transparent 50%)', // Google Red
              'radial-gradient(circle at 50% 90%, rgba(244, 180, 0, 0.08) 0%, transparent 50%)',  // Google Yellow
              'radial-gradient(circle at 30% 60%, rgba(15, 157, 88, 0.08) 0%, transparent 50%)',  // Google Green
            ],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-0"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        {/* Main section heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold gold-gradient tracking-wide">
            The Ultimate Destination
          </h2>
          <p className="font-cormorant text-xl md:text-2xl text-softIvory/60 italic mt-2">
            Where dreams align with reality
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Portrait Photo - Centered wide-screen feel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="relative order-2 md:order-1"
          >
            <div className="relative w-full h-[500px] md:h-[600px] rounded-lg overflow-hidden shadow-2xl border border-warmGold/20">
              <Image
                src="/images/ayushi5.jpeg"
                alt="Ayushi - Destination Google"
                fill
                className="object-cover"
              />
            </div>

            {/* Glowing Google effect */}
            <motion.div
              animate={{
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.03, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -inset-8 bg-gradient-radial from-warmGold/20 via-transparent to-transparent blur-3xl -z-10"
            />
          </motion.div>

          {/* Text Content & Animate Timers */}
          <div className="space-y-10 order-1 md:order-2 text-center md:text-left flex flex-col justify-center">
            <div className="space-y-4">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: showText >= 1 ? 1 : 0, y: showText >= 1 ? 0 : 10 }}
                transition={{ duration: 1 }}
                className="font-cormorant text-3xl md:text-4xl text-softIvory/80 italic"
              >
                Next Stop...
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: showText >= 2 ? 1 : 0, y: showText >= 2 ? 0 : 10 }}
                transition={{ duration: 1 }}
                className="font-playfair text-3xl md:text-5xl font-semibold text-warmGold"
              >
                Mountain View
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: showText >= 3 ? 1 : 0,
                scale: showText >= 3 ? 1 : 0.9,
              }}
              transition={{ duration: 1.2, type: 'spring', stiffness: 80 }}
              className="relative py-4"
            >
              <h2 className="font-playfair text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter gold-gradient leading-none">
                GOOGLE
              </h2>

              {/* Glowing aura */}
              <motion.div
                animate={{
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 blur-3xl bg-gradient-to-r from-blue-500/20 via-yellow-500/20 to-red-500/20 -z-10"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: showText >= 3 ? 1 : 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="font-inter text-lg md:text-xl text-softIvory/80 leading-relaxed max-w-lg mx-auto md:mx-0"
            >
              The tech world belongs to those brave enough to redefine it. Your ambition, your flawless logic, and your unyielding spirit are paving a direct path to the cutting edge of innovation. You aren't just aiming for a seat at the table; you are preparing to lead it.
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 4.5 }}
              className="h-[2px] bg-gradient-to-r from-warmGold via-amberHighlight to-transparent origin-left w-full mt-4"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
