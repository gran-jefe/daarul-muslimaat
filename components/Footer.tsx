'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Enrol', href: '#enrol' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-navy text-white section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 md:gap-12 mb-12"
        >
          {/* Brand section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="Daarul Muslimaat Logo"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="font-amiri font-bold text-lg">Daarul Muslimaat</span>
            </div>
            <p className="text-gray-300 mb-4">
              Female Qur'aan Institute
            </p>
            <p className="text-gold font-amiri" dir="rtl">
              ضروة البنات المسلمات
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-lg mb-4 font-amiri">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-cyan transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4 font-amiri">Get In Touch</h3>
            <a
              href="https://wa.me/2348105777882"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:text-green-300 transition-colors flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.946 1.262 9.869 9.869 0 006.364 16.787h.005c5.467 0 9.91-4.53 9.91-10.112 0-.565-.055-1.126-.16-1.672a7.118 7.118 0 00-2.079-4.701 7.089 7.089 0 00-5.032-1.864c-1.331 0-2.633.256-3.86.738" />
              </svg>
              WhatsApp: +234 810 577 7882
            </a>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="text-center text-gray-400 text-sm">
            <p>
              © {currentYear} Daarul Muslimaat Female Qur'aan Institute. All rights reserved.
            </p>
            <p className="text-gold font-amiri mt-2">
              ضروة البنات المسلمات للقرآن الكريم
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
