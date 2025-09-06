"use client";

import React from 'react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { 
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUpImmediate, inViewViewport } from '@/lib/animation-utils';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6,
      ease: "easeOut" as const
    }
  }
};

export default function ReferenzenContent() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 px-4 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUpImmediate}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Unsere <span className="text-blue-700">Referenzen</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Informationen zu unseren Projekten werden in Kürze verfügbar sein.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Placeholder Content */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto"
          >
            <p className="text-lg text-gray-600 mb-8">
              Diese Seite befindet sich im Aufbau. Bald finden Sie hier Informationen zu unseren erfolgreich abgeschlossenen Projekten.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-700 py-16 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Interessiert an unseren Leistungen?
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              Kontaktieren Sie uns für ein unverbindliches Angebot.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                asChild
                variant="outline"
                className="border-2 border-white text-black px-8 py-3 rounded-md font-medium text-lg"
              >
                <Link href="/kontakt">
                  Kontakt aufnehmen
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
