'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import { inViewViewport } from '@/lib/animation-utils';

const footerLinks = [
  { href: '/impressum', label: 'Impressum' },
  { href: '/datenschutz', label: 'Datenschutz' },
  { href: '/kontakt', label: 'Kontakt' }
];

const socialLinks = [
  { href: 'https://facebook.com', label: 'Facebook', icon: Facebook },
  { href: 'https://instagram.com', label: 'Instagram', icon: Instagram }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6
    }
  }
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  // Force light theme for the footer
  useEffect(() => {
    document.documentElement.style.setProperty('--footer-background', '#f8f9fa');
    document.documentElement.style.setProperty('--footer-text', '#333333');
  }, []);
  
  return (
    <footer className="w-full bg-[#f8f9fa] text-gray-700 py-12 border-t border-gray-200">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Logo and Description */}
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
          >
            <Link href="/" className="font-bold text-blue-700 text-xl flex items-center mb-4">
              <span>Calbaza</span>
              <span className="ml-1 text-gray-700 font-medium">Hausmeisterservice</span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              Ihr zuverlässiger Partner für professionelle Hausmeisterdienstleistungen. 
              Wir bieten qualitativ hochwertige Lösungen für Privathaushalte, 
              Hausverwaltungen und Gewerbeimmobilien.
            </p>
          </motion.div>
          
          {/* Column 2: Contact Information */}
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            className="md:ml-8"
          >
            <h3 className="font-medium mb-4 text-gray-800">Kontaktieren Sie uns</h3>
            <address className="not-italic text-gray-600 text-sm space-y-2">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-0.5 text-blue-700 flex-shrink-0" />
                <span>Spitalgasse 5<br />79206 Breisach am Rhein</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-2 text-blue-700 flex-shrink-0" />
                <span>+49 176 62738229</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-2 text-blue-700 flex-shrink-0" />
                <span>info@calbaza-hms.de</span>
              </div>
            </address>
          </motion.div>
          
          {/* Column 3: Important Pages and Social Links */}
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
          >
            <h3 className="font-medium mb-4 text-gray-800">Wichtige Seiten</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-gray-600 hover:text-blue-700 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            
            <h3 className="font-medium mt-6 mb-4 text-gray-800">Folgen Sie uns</h3>
            <div className="flex gap-4 text-sm">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-blue-700 transition-colors flex items-center"
                  >
                    <Icon className="h-5 w-5 mr-1" />
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
        
        <div className="mt-12 pt-6 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-gray-600">
            © {currentYear} Calbaza Hausmeisterservice. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center mt-4 md:mt-0">
            <span className="text-xs text-gray-400 flex items-center">
              <span className="inline-block w-6 h-px bg-gray-300 mr-2"></span>
              <Link 
                href="https://malinovskiy.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-500 hover:text-blue-600 transition-colors flex items-center"
              >
                Developed by Malinovskiy Consulting
              </Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
