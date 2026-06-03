'use client';

import { motion } from 'framer-motion';
import { RiWhatsappFill } from 'react-icons/ri';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/2348105777882"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-40"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      whileHover={{ scale: 1.1 }}
      title="Chat with us on WhatsApp"
    >
      <div className="bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full p-4 shadow-lg">
        <RiWhatsappFill size={24} />
      </div>
    </motion.a>
  );
}
