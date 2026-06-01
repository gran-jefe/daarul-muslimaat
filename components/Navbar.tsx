'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkSection, setIsDarkSection] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Detect if we're over a dark or light section
      const sections = document.querySelectorAll('section');
      let currentDarkSection = true;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        // Check if section is in the upper half of viewport
        if (rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
          const bgColor = window.getComputedStyle(section).backgroundColor;
          // Light sections: off-white and white
          currentDarkSection = !bgColor.includes('rgb(240') && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent';
          if (bgColor.includes('rgb(255') || bgColor.includes('rgb(240')) {
            currentDarkSection = false;
          }
        }
      });

      setIsDarkSection(currentDarkSection);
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

  const textColor = isDarkSection ? 'text-white' : 'text-navy';
  const navBg = isScrolled
    ? isDarkSection
      ? 'bg-white/10 backdrop-blur-md border border-white/20'
      : 'bg-white/80 backdrop-blur-md shadow-lg border border-white/30'
    : 'bg-transparent';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="#home" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <Image
            src="/logo.png"
            alt="Daarul Muslimaat Logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className={`font-amiri font-bold hidden sm:inline text-sm md:text-base transition-colors ${textColor}`}>
            Daarul Muslimaat
          </span>
        </Link>

        {/* Nav Links - Hidden on mobile */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`hover:text-cyan transition-colors ${textColor}`}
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
