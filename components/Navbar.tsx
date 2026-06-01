'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#courses', label: 'Courses' },
    { href: '#enrol', label: 'Enrol' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-effect shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="#" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-cyan rounded-full flex items-center justify-center">
            <span className="text-navy font-bold text-sm">DM</span>
          </div>
          <span className="font-amiri font-bold text-navy hidden sm:inline">Daarul Muslimaat</span>
        </Link>

        {/* Nav Links - Hidden on mobile */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-navy hover:text-cyan transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <a
          href="https://wa.me/2348105777882"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-whatsapp text-sm md:text-base"
        >
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
