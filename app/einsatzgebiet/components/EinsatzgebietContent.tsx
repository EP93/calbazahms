"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Car, 
  Building, 
  Home,
  Phone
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

// Primary service areas
const primaryAreas = [
  {
    city: 'Freiburg im Breisgau',
    description: 'Unser Hauptstandort und Zentrum unseres Einsatzgebiets mit vollständiger Abdeckung aller Stadtteile.',
    districts: ['Altstadt', 'Wiehre', 'Stühlinger', 'Herdern', 'Zähringen', 'Rieselfeld', 'Vauban', 'Haslach', 'Betzenhausen']
  },
  {
    city: 'Emmendingen',
    description: 'Vollständige Abdeckung der Stadt Emmendingen und umliegender Gemeinden.',
    districts: ['Stadtmitte', 'Bürkle-Bleiche', 'Maleck', 'Kollmarsreute', 'Mundingen', 'Windenreute']
  },
  {
    city: 'Breisach am Rhein',
    description: 'Service für die Stadt Breisach und angrenzende Ortschaften.',
    districts: ['Altstadt', 'Hochstetten', 'Gündlingen', 'Niederrimsingen', 'Oberrimsingen']
  }
];

// Secondary service areas
const secondaryAreas = [
  'Bad Krozingen', 'Staufen', 'Kirchzarten', 'Dreisamtal', 'Kaiserstuhl',
  'Gottenheim', 'Bötzingen', 'March', 'Umkirch', 'Denzlingen', 'Waldkirch',
  'Gundelfingen', 'Merzhausen', 'Au', 'Wittnau', 'Sölden', 'Bollschweil'
];

// Benefits of local service
const localBenefits = [
  {
    icon: Clock,
    title: 'Schnelle Reaktionszeiten',
    description: 'Durch unsere lokale Präsenz können wir bei Notfällen schnell vor Ort sein.'
  },
  {
    icon: Car,
    title: 'Geringe Anfahrtskosten',
    description: 'Kurze Wege bedeuten für Sie geringere Kosten und effizienteren Service.'
  },
  {
    icon: Building,
    title: 'Lokale Expertise',
    description: 'Wir kennen die Region und ihre spezifischen Anforderungen bestens.'
  },
  {
    icon: Home,
    title: 'Persönliche Betreuung',
    description: 'Als lokaler Anbieter legen wir Wert auf persönlichen Kontakt und individuelle Betreuung.'
  }
];

export default function EinsatzgebietContent() {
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
              Unser <span className="text-blue-700">Einsatzgebiet</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Entdecken Sie, wo wir unsere professionellen Hausmeisterdienstleistungen anbieten – 
              Freiburg im Breisgau und Umgebung mit einem Radius von bis zu 30 Kilometern.
            </p>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 text-blue-200 opacity-10 rotate-12">
          <MapPin size={120} />
        </div>
        <div className="absolute bottom-10 left-20 text-blue-200 opacity-10 -rotate-12">
          <MapPin size={100} />
        </div>
      </section>

      {/* Map Overview Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={inViewViewport}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Freiburg und Umgebung
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Calbaza Hausmeisterservice ist Ihr verlässlicher Partner für professionelle Hausmeisterdienstleistungen
                in Freiburg im Breisgau und im gesamten Umkreis bis zu 30 Kilometer.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Unser Hauptsitz befindet sich in Freiburg, was uns ermöglicht, schnell und flexibel in der gesamten
                Region tätig zu werden – für Privathaushalte ebenso wie für gewerbliche Kunden und Hausverwaltungen.
              </p>
              
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 mb-8">
                <h3 className="font-semibold text-xl text-gray-800 mb-4 flex items-center">
                  <MapPin className="h-5 w-5 text-blue-700 mr-2" />
                  Zentraler Standort
                </h3>
                <p className="text-gray-700">
                  <strong>Calbaza Hausmeisterservice</strong><br />
                  Spitalgasse 5<br />
                  79206 Breisach am Rhein
                </p>
                <div className="mt-4 flex items-center text-blue-700">
                  <Phone className="h-4 w-4 mr-2" />
                  <span className="font-medium">+49 176 62738229</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={inViewViewport}
              className="relative h-[28rem] rounded-xl overflow-hidden shadow-2xl bg-blue-100"
            >
              {/* Map background with gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-200/50 to-blue-50/30"></div>
              
              {/* Map container */}
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <div className="w-full max-w-md flex flex-col items-center">
                  {/* Map with border */}
                  <div className="relative w-full h-64 rounded-xl overflow-hidden border-4 border-white shadow-lg bg-white">
                    <div className="absolute inset-0 bg-blue-50"></div>
                    
                    {/* Map content - fallback colored background if SVG doesn't load */}
                    <div className="relative w-full h-full flex items-center justify-center">
                      <Image
                        src="/images/home/Freiburg_map.svg"
                        width={400}
                        height={300}
                        alt="Calbaza Hausmeisterservice Einsatzgebiet"
                        className="object-contain"
                      />
                    </div>
                    
                    {/* Center marker with pulse */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                      {/* Outer pulse ring */}
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-2 border-blue-500/30 border-dashed"></div>
                      
                      {/* Pulse effect */}
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -inset-4 w-8 h-8 rounded-full bg-blue-600/20 animate-ping"></div>
                      
                      {/* Center point */}
                      <div className="relative w-4 h-4 bg-blue-600 rounded-full border-2 border-white"></div>
                    </div>
                  </div>
                  
                  {/* Caption */}
                  <div className="mt-4 bg-white/90 p-3 rounded-lg shadow-sm text-center">
                    <p className="text-blue-700 font-medium">30 km Serviceradius</p>
                    <p className="text-sm text-gray-600">Ab unserem Standort in Freiburg</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Primary Service Areas */}
      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Unsere Haupteinsatzgebiete
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              In diesen Städten und Gemeinden sind wir besonders aktiv und bieten unseren vollständigen Service an
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            className="space-y-12"
          >
            {primaryAreas.map((area, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100"
              >
                <div className="p-6 md:p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 flex items-center">
                    <span className="bg-blue-100 text-blue-700 p-2 rounded-md mr-3">
                      <MapPin className="h-5 w-5" />
                    </span>
                    {area.city}
                  </h3>
                  <p className="text-gray-600 mb-6">{area.description}</p>
                  
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                    <h4 className="font-medium text-gray-800 mb-3">Stadtteile & Ortschaften:</h4>
                    <div className="flex flex-wrap gap-2">
                      {area.districts.map((district, i) => (
                        <span 
                          key={i} 
                          className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"
                        >
                          {district}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Secondary Service Areas */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            variants={fadeInUp}
            className="max-w-3xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Weitere Einsatzgebiete
              </h2>
              <p className="text-lg text-gray-600">
                Neben unseren Haupteinsatzgebieten sind wir auch in diesen Orten für Sie tätig
              </p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={inViewViewport}
              className="bg-white rounded-xl shadow-md p-8 border border-gray-100"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {secondaryAreas.map((area, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.5 }}
                    viewport={inViewViewport}
                    className="flex items-start"
                  >
                    <div className="text-blue-700 mr-2 flex-shrink-0">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <p className="text-gray-700">{area}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                viewport={inViewViewport}
                className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100"
              >
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-blue-700 mr-2 mt-1 flex-shrink-0" />
                  <p className="text-gray-700">
                    Ist Ihr Ort nicht dabei? Kontaktieren Sie uns gerne für eine individuelle Anfrage. 
                    In vielen Fällen können wir auch über unser reguläres Einsatzgebiet hinaus tätig werden.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits of Local Service */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
        {/* Decorative blurred circles */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full filter blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl opacity-10 translate-x-1/2 translate-y-1/2"></div>
        
        <div className="container mx-auto relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Vorteile eines lokalen Partners
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Warum es sich lohnt, mit einem Hausmeisterservice aus Ihrer Region zusammenzuarbeiten
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {localBenefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ y: -10 }}
                  className="relative bg-white rounded-xl shadow-lg p-6 backdrop-blur-sm border border-blue-100/50"
                >
                  <div className="absolute -right-3 -top-3 w-24 h-24 bg-blue-100 rounded-full blur-3xl opacity-70 z-0"></div>
                  <div className="relative z-10">
                    <div className="bg-blue-100 text-blue-700 p-3 rounded-lg inline-flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-800">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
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
              Hausmeisterservice in Ihrer Nähe gesucht?
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              Kontaktieren Sie uns für ein individuelles Angebot. Wir freuen uns darauf, 
              Sie kennenzulernen und Ihnen mit unseren Dienstleistungen zur Seite zu stehen.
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
