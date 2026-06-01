'use client';

import { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const AnimatedCounter = ({ target, duration = 2 }: { target: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);

      setCount(Math.floor(progress * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}</span>;
};

export default function About() {
  return (
    <section id="about" className="section-padding bg-off-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title text-center mb-12">About Daarul Muslimaat</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Daarul Muslimaat is dedicated to nurturing Muslim females through comprehensive Qur'aanic education. We believe every sister deserves access to quality Islamic learning, from beginner recitation to advanced memorization and Arabic language studies.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our structured curriculum is designed to build a strong foundation in Qur'aan, Tajweed, and Islamic knowledge, fostering confident, knowledgeable Muslim women who live the Qur'aan in their daily lives.
            </p>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            {[
              { number: 3, label: 'Levels of Learning' },
              { number: 10, label: 'Subjects Offered', suffix: '+' },
              { number: 100, label: 'Flexible Classes', suffix: '%' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-5xl font-bold text-cyan mb-2">
                  <AnimatedCounter target={stat.number} />
                  {stat.suffix}
                </div>
                <p className="text-gray-600 text-xs md:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
