'use client';

import { motion } from 'framer-motion';

export default function Enrol() {
  return (
    <section id="enrol" className="section-padding bg-navy text-white relative overflow-hidden">
      {/* Decorative border */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gold"></div>
      <div className="absolute bottom-0 left-0 w-full h-2 bg-gold"></div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-amiri mb-6">
            Ready to Begin Your Qur'aanic Journey?
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl mb-10 text-gray-300"
        >
          Classes are flexible – reach out on WhatsApp to enrol today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <a
            href="https://wa.me/2348105777882"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block cta-whatsapp text-lg px-8 py-4 hover:animate-pulse"
          >
            Start Learning on WhatsApp
          </a>
        </motion.div>

        {/* Arabic verse */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-amiri text-gold"
          dir="rtl"
        >
          بسم الله الرحمن الرحيم
        </motion.div>
      </div>
    </section>
  );
}
