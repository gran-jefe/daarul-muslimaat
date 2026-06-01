'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

interface CourseCardProps {
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  subjects: string[];
  index: number;
}

const CourseCard = ({ level, subjects, index }: CourseCardProps) => {
  const levelColors = {
    Beginner: { badge: 'bg-blue-100 text-blue-700', border: 'border-blue-300' },
    Intermediate: { badge: 'bg-purple-100 text-purple-700', border: 'border-purple-300' },
    Advanced: { badge: 'bg-gold/20 text-gold', border: 'border-gold' },
  };

  const colors = levelColors[level];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,180,216,0.1)' }}
      className={`border-2 ${colors.border} rounded-xl p-6 md:p-8 bg-white hover:shadow-xl transition-all`}
    >
      {/* Badge */}
      <div className={`${colors.badge} w-fit px-4 py-2 rounded-full text-sm font-semibold mb-6`}>
        {level}
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold font-amiri text-navy mb-6">{level} Level</h3>

      {/* Subjects list */}
      <ul className="space-y-3 mb-8">
        {subjects.map((subject, idx) => (
          <li key={idx} className="flex items-start gap-3 text-gray-700">
            <span className="text-cyan font-bold mt-1">✓</span>
            <span>{subject}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <Link href="#enrol" className="cta-primary block text-center">
        Enrol Now
      </Link>
    </motion.div>
  );
};

export default function Courses() {
  const coursesData = [
    {
      level: 'Beginner' as const,
      subjects: [
        'Tajheeha Class (Nurul Bayaan)',
        'Memorization of Juzu Amma',
        'Islamic Studies (Adhkar & Hadith)',
      ],
    },
    {
      level: 'Intermediate' as const,
      subjects: [
        'Qur\'aan Recitation Guide',
        'Tajweed Class',
        'Memorization',
        'Tawheed & Fiqh',
        'Seerah & Adab',
        'Hadith Studies',
      ],
    },
    {
      level: 'Advanced' as const,
      subjects: [
        'Memorization (Hifz)',
        'Advanced Tajweed',
        'Arabic Language',
        'Advanced Islamic Studies',
      ],
    },
  ];

  return (
    <section id="courses" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Our Courses</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Three levels of structured learning designed to take you from beginner to advanced Islamic studies
          </p>
        </motion.div>

        {/* Course cards grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {coursesData.map((course, index) => (
            <CourseCard
              key={course.level}
              level={course.level}
              subjects={course.subjects}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
