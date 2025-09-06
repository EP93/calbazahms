'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, PhoneCall } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { SheetTitle } from '@/components/ui/sheet';

const navLinks = [
  { href: '/', label: 'Startseite' },
  { href: '/leistungen', label: 'Leistungen' },
  { href: '/ueber-uns', label: 'Über Uns' },
  { href: '/referenzen', label: 'Referenzen' },
  { href: '/einsatzgebiet', label: 'Einsatzgebiet' },
  { href: '/kontakt', label: 'Kontakt' },
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  // Set the theme to light immediately for header/footer
  useEffect(() => {
    // Force light theme for the header specifically using CSS
    document.documentElement.style.setProperty('--header-background', '#ffffff');
    document.documentElement.style.setProperty('--header-text', '#333333');
  }, []);

  // Framer Motion scroll animations
  const { scrollY } = useScroll();
  const headerHeight = useTransform(scrollY, [0, 100], [100, 70]);
  const headerPadding = useTransform(scrollY, [0, 100], [16, 8]);
  const logoScale = useTransform(scrollY, [0, 100], [1, 0.9]);

  // Check if scrolled for additional styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      style={{ 
        height: headerHeight,
        paddingTop: headerPadding,
        paddingBottom: headerPadding
      }}
      className={`w-full fixed top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 md:px-6 lg:px-8 h-full">
        <motion.div style={{ scale: logoScale }}>
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-10 sm:h-12 w-auto">
              <Image
                src="/logo.png"
                alt="Calbaza Hausmeisterservice Logo"
                width={180}
                height={48}
                className="hidden sm:block h-12 w-auto object-contain"
                priority
              />
              <Image
                src="/logo_mobile.png"
                alt="Calbaza Hausmeisterservice Logo"
                width={40}
                height={40}
                className="block sm:hidden h-10 w-auto object-contain"
                priority
              />
            </div>
          </Link>
        </motion.div>

        {/* Phone number - Visible on medium screens */}
        <div className="hidden md:flex lg:absolute lg:right-8 items-center text-blue-700 mr-4">
          <PhoneCall className="h-4 w-4 mr-2" />
          <span className="font-medium">+49 176 62738229</span>
        </div>

        {/* Desktop Navigation - Centered */}
        <nav className="hidden lg:flex items-center absolute left-1/2 transform -translate-x-1/2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium transition-colors hover:text-blue-600 relative ${
                  isActive ? 'text-blue-700 font-semibold' : 'text-gray-700'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.div 
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-700"
                    layoutId="desktopNavIndicator"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center lg:hidden">
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" aria-label="Menü öffnen" className="text-gray-700">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-md bg-white p-0 [&>button]:hidden">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center p-4 border-b border-gray-100">
                  <Image
                    src="/logo_mobile.png"
                    alt="Calbaza Hausmeisterservice Logo"
                    width={40}
                    height={40}
                    className="h-10 w-auto object-contain"
                  />
                  <SheetClose asChild>
                    <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-gray-100">
                      <X className="h-5 w-5" />
                      <span className="sr-only">Schließen</span>
                    </Button>
                  </SheetClose>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="flex items-center text-blue-700 p-3 bg-blue-50 rounded-lg mb-6">
                    <PhoneCall className="h-5 w-5 mr-3" />
                    <span className="font-medium">+49 176 62738229</span>
                  </div>
                  
                  <nav className="flex flex-col gap-2">
                    {navLinks.map((link) => {
                      const isActive = pathname === link.href;
                      return (
                        <SheetClose asChild key={link.href}>
                          <Link
                            href={link.href}
                            className={`px-4 py-3 rounded-md text-base font-medium transition-colors ${
                              isActive 
                                ? 'bg-blue-50 text-blue-700' 
                                : 'text-gray-700 hover:bg-gray-100'
                            }`}
                          >
                            {link.label}
                          </Link>
                        </SheetClose>
                      );
                    })}
                  </nav>
                </div>
                
                <div className="p-4 border-t border-gray-100 mt-auto">
                  <Button asChild className="w-full bg-blue-700 hover:bg-blue-800">
                    <Link href="/kontakt">Kontakt aufnehmen</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}