'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function NetflixNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-deepBlack/95 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button onClick={() => scrollToSection('hero')} className="font-playfair text-2xl md:text-3xl font-bold gold-gradient cursor-pointer">
            AYUSHI'S STORY
          </button>
          <div className="hidden md:flex gap-6 font-inter text-sm">
            <button onClick={() => scrollToSection('hero')} className="text-softIvory/80 hover:text-warmGold transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('quiet-grind')} className="text-softIvory/80 hover:text-warmGold transition-colors">
              The Grind
            </button>
            <button onClick={() => scrollToSection('visionary-action')} className="text-softIvory/80 hover:text-warmGold transition-colors">
              Vision
            </button>
            <button onClick={() => scrollToSection('destination-google')} className="text-softIvory/80 hover:text-warmGold transition-colors">
              Google
            </button>
            <button onClick={() => scrollToSection('heart-behind-brilliance')} className="text-softIvory/80 hover:text-warmGold transition-colors">
              Her Heart
            </button>
            <button onClick={() => scrollToSection('finale')} className="text-softIvory/80 hover:text-warmGold transition-colors">
              Finale
            </button>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-4xl">🌻</span>
        </div>
      </div>
    </motion.nav>
  );
}
