'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-navy text-white overflow-hidden flex items-center justify-center pt-20 md:pt-0"
    >
      {/* Geometric pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1000 1000">
          <pattern id="stars" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
            <circle cx="100" cy="100" r="2" fill="currentColor" className="text-cyan" />
            <circle cx="30" cy="30" r="1.5" fill="currentColor" className="text-gold" />
            <circle cx="170" cy="170" r="1.5" fill="currentColor" className="text-gold" />
          </pattern>
          <rect width="1000" height="1000" fill="url(#stars)" />
        </svg>
      </div>

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 text-center"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Main heading */}
        <motion.h1
          variants={item}
          className="text-3xl sm:text-4xl md:text-6xl font-bold font-amiri mb-6 leading-tight"
        >
          Learn the Qur'aan.
          <br />
          <span className="text-cyan">Build Your Foundation.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={item}
          className="text-lg md:text-xl mb-8 text-gray-300 max-w-2xl mx-auto"
        >
          Flexible online Qur'aan and Islamic studies classes for Muslim females – all levels welcome.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="#enrol" className="cta-primary">
            Enrol Now
          </Link>
          <Link href="#courses" className="cta-secondary">
            View Courses
          </Link>
        </motion.div>

        {/* Decorative mosque silhouette */}
        <motion.div
          variants={item}
          className="mt-16"
        >
          <svg viewBox="0 0 400 300" className="w-64 h-48 mx-auto opacity-30">
            {/* Dome */}
            <circle cx="200" cy="120" r="80" fill="none" stroke="currentColor" className="text-cyan" strokeWidth="2" />
            {/* Minarets */}
            <rect x="80" y="140" width="20" height="100" fill="currentColor" className="text-gold" />
            <rect x="300" y="140" width="20" height="100" fill="currentColor" className="text-gold" />
            {/* Crescent */}
            <circle cx="200" cy="60" r="25" fill="none" stroke="currentColor" className="text-cyan" strokeWidth="2" />
            <circle cx="215" cy="60" r="25" fill="currentColor" className="text-navy" />
          </svg>
        </motion.div>

        {/* Arabic tagline */}
        <motion.p
          variants={item}
          className="mt-12 text-lg font-amiri text-gold"
          dir="rtl"
        >
          ضروة التعليم الديني للنساء المسلمات
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-cyan rounded-full flex justify-center">
          <div className="w-1 h-2 bg-cyan rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
}
