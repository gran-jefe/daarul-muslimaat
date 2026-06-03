'use client';

import { motion } from 'framer-motion';

interface TutorCardProps {
  name: string;
  specialization: string;
  index: number;
}

const TutorCard = ({ name, specialization, index }: TutorCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="bg-gradient-to-br from-cyan/10 to-blue-100/30 p-8 rounded-lg border border-cyan/30 hover:shadow-lg transition-all text-center"
  >
    <div className="w-16 h-16 bg-cyan/20 rounded-full flex items-center justify-center mx-auto mb-6">
      <span className="text-3xl">👩‍🏫</span>
    </div>
    <h3 className="text-xl font-bold text-navy mb-2">{name}</h3>
    <p className="text-cyan font-semibold text-sm">{specialization}</p>
    <div className="mt-4 pt-4 border-t border-cyan/20">
      <p className="text-gray-600 text-sm">Haafidho</p>
    </div>
  </motion.div>
);

export default function Tutors() {
  const tutors = [
    {
      name: 'Salaudeen Maryam Oyindamola',
      specialization: 'Islamic Studies & Tajweed',
    },
    {
      name: 'Abdullateef Habeebah',
      specialization: 'Quranic Memorization & Recitation',
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Meet Our Expert Tutors</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Learn from experienced and qualified Islamic educators dedicated to your success
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {tutors.map((tutor, index) => (
            <TutorCard key={index} {...tutor} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
