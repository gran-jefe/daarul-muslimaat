'use client';

import { motion } from 'framer-motion';

interface FeatureProps {
  icon: string;
  title: string;
  description: string;
  index: number;
}

const Feature = ({ icon, title, description, index }: FeatureProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="bg-white p-6 md:p-8 rounded-lg border border-gray-100 hover:shadow-lg transition-shadow"
  >
    <div className="text-4xl mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-navy mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </motion.div>
);

export default function WhyUs() {
  const features = [
    {
      icon: '👩‍🎓',
      title: 'Female-Only Environment',
      description: 'A supportive and comfortable learning space designed specifically for Muslim women',
    },
    {
      icon: '🕐',
      title: 'Flexible Scheduling',
      description: 'Classes designed around your schedule – learn at your own pace',
    },
    {
      icon: '📚',
      title: 'Structured Curriculum',
      description: 'Carefully designed courses that build knowledge progressively',
    },
    {
      icon: '✨',
      title: 'Authentic Islamic Teaching',
      description: 'Grounded in Qur\'aan and authentic Islamic principles',
    },
    {
      icon: '🌟',
      title: 'Open to All Levels',
      description: 'Whether beginner or advanced, we have the right course for you',
    },
    {
      icon: '💬',
      title: 'WhatsApp Support',
      description: 'Direct support and guidance available when you need it most',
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
          <h2 className="section-title">Why Choose Daarul Muslimaat?</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <Feature key={index} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
