'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface TestimonialCardProps {
  name: string;
  text: string;
  index: number;
}

const TestimonialCard = ({ name, text, index }: TestimonialCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="bg-white p-6 md:p-8 rounded-lg border border-gray-100 hover:shadow-lg transition-shadow"
  >
    <div className="flex items-start gap-4 mb-4">
      <div className="text-2xl">⭐</div>
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-gold text-xl">★</span>
        ))}
      </div>
    </div>
    <p className="text-gray-700 mb-6 italic leading-relaxed">"{text}"</p>
    <div className="border-t pt-4">
      <p className="font-semibold text-navy">{name}</p>
      <p className="text-sm text-cyan">Student</p>
    </div>
  </motion.div>
);

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Folorunsho Sofiyah',
      text: 'Jazakumullahu Khairan ma for the sweet, lovely, comforting way of teaching. I have improved so much since I started this journey with you and I have become more hungry for knowledge. I love the constant growth even though I am not there yet, but I know I am not who I was before. I am so grateful for that.',
    },
    {
      name: 'Abdulrahman Roheemah',
      text: 'Assalam Alaikum ma. Thank you for not being tired of my mistakes and for staying patient with my learning. I\'m really glad I started this Tajweed journey. Paying the fees myself has made me more focused. Even though I find it difficult to pronounce some words the way it\'s supposed to be pronounced, I appreciate how you keep encouraging me to keep trying. Jazakumllahu Khairan ma.',
    },
    {
      name: 'FAAIDAH BELLO',
      text: 'Your service is not good and I am bringing my whole family! You are good, Allahuma baarik. You are very very patient with your students, and your teaching methodology is great.',
    },
  ];

  return (
    <section className="section-padding bg-off-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title">What Our Students Say</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from our amazing students about their learning journey with Daarul Muslimaat
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
