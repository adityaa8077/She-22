'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function FinaleSection() {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section
      id="finale"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-24 px-6 bg-deepBlack"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Final Showcase Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.5 }}
          className="relative mb-20"
        >
          <div className="relative w-full h-[500px] md:h-[600px] rounded-lg overflow-hidden shadow-2xl border border-warmGold/20">
            <Image
              src="/images/ayushi7.jpeg"
              alt="Ayushi Tiwari - The Final Chapter"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -inset-4 bg-gradient-radial from-warmGold/10 to-transparent blur-3xl -z-10"></div>
        </motion.div>

        {/* Cinematic Closing Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-center space-y-12 mb-20"
        >
          <div className="glass rounded-lg p-10 border border-warmGold/25 max-w-4xl mx-auto">
            <p className="font-cormorant text-2xl md:text-4xl text-softIvory italic leading-relaxed">
              She didn't just prepare to conquer the future.
              <br />
              <span className="gold-gradient font-bold not-italic">
                She built the logic to define it, one day at a time.
              </span>
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="space-y-6"
          >
            <p className="font-cormorant text-3xl md:text-5xl text-softIvory/70 italic">
              This is not the end.
              <br />
              It is merely the next chapter.
            </p>

            <div className="section-divider my-8 mx-auto"></div>

            <p className="font-playfair text-4xl md:text-6xl font-bold gold-gradient tracking-wide">
              The best is yet to come.
            </p>
          </motion.div>
        </motion.div>

        {/* Sunflower Pride Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-center mb-20"
        >
          <div className="inline-block glass rounded-full px-12 py-5 border border-warmGold/35 shadow-lg">
            <p className="font-cormorant text-2xl md:text-4xl text-warmGold flex items-center justify-center gap-4">
              <span className="text-5xl">🌻</span>
              <span className="italic font-semibold">Proud of You, Sis</span>
            </p>
          </div>
        </motion.div>

        {/* Personal Message from Brother */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 1.6 }}
          className="mt-24 mb-16"
        >
          <div className="max-w-4xl mx-auto relative">
            {/* Decorative quotation marks */}
            <div className="absolute -top-12 -left-6 text-9xl text-warmGold/10 font-cormorant select-none">“</div>
            <div className="absolute -bottom-16 -right-6 text-9xl text-warmGold/10 font-cormorant select-none">”</div>

            <div className="glass rounded-lg p-10 md:p-14 border border-warmGold/35 relative shadow-2xl">
              <div className="space-y-8 font-inter text-lg text-softIvory/90 leading-relaxed">
                <p className="font-playfair text-2xl md:text-3xl text-warmGold font-semibold text-center mb-6">
                  A Message from Your Brother
                </p>

                <p>
                  You mean absolutely everything to me. You are not just my sister; you are my anchor, my inspiration, and one of my favorite people in this entire world.
                </p>

                <p>
                  Watching you navigate life's challenges with such a pure soul makes me want to be a better person every single day. I am endlessly proud of the visionary you are becoming, but I am even prouder of the human being you already are.
                </p>

                <p>
                  No matter how high you soar, always remember that I am in your corner, cheering the loudest.
                </p>

                <p className="font-cormorant text-2xl md:text-3xl text-warmGold italic text-center font-medium pt-4">
                  Thank you for being the absolute best sister.
                </p>
              </div>

              <div className="border-t border-warmGold/15 pt-8 mt-10 text-center">
                <p className="font-playfair text-xl text-warmGold font-semibold uppercase tracking-widest">
                  With Endless Love & Pride
                </p>
                <div className="text-center mt-6">
                  <span className="text-5xl">🌻</span>
                </div>
              </div>
            </div>

            {/* Glowing gold highlight */}
            <div className="absolute inset-0 bg-gradient-radial from-warmGold/15 to-transparent blur-3xl -z-10"></div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 2.0 }}
          className="text-center pt-16 border-t border-warmGold/20 mt-20"
        >
          <p className="font-inter text-softIvory/60 text-lg italic">
            Designed with admiration, respect, and endless pride.
          </p>
          <p className="font-inter text-softIvory/45 text-sm mt-4">
            © {new Date().getFullYear()} • A Cinematic Tribute to an Extraordinary Sister
          </p>
        </motion.footer>
      </div>
    </section>
  );
}
