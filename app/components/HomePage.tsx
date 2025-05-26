"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Wrench, ArrowRight, Hammer, Droplet, Leaf, Clock, ThumbsUp, Shield, Euro } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const services = [
  {
    icon: Hammer,
    title: 'Hausmeisterdienste',
    description: 'Regelmäßige Instandhaltung und Kleinreparaturen für Ihr Gebäude',
    image: '/images/home/index-gardener.jpg'
  },
  {
    icon: Wrench,
    title: 'Haustechnik',
    description: 'Fachmännische Wartung und Reparatur technischer Anlagen in Ihrer Immobilie',
    image: '/images/home/immo-wegmann-7cNw5DZAVkc-unsplash.jpg'
  },
  {
    icon: Leaf,
    title: 'Gartenpflege',
    description: 'Professionelle Gartenpflege und Rasenmähen für gepflegte Außenanlagen',
    image: '/images/home/maciej-karon-T719hFjv3mc-unsplash.jpg'
  },
  {
    icon: Droplet,
    title: 'Reinigung',
    description: 'Gründliche Reinigungsarbeiten für ein sauberes Erscheinungsbild Ihrer Immobilie',
    image: '/images/home/towfiqu-barbhuiya--9gPKrsbGmc-unsplash.jpg'
  }
];

const benefits = [
  {
    icon: Clock,
    title: 'Schnelle Reaktionszeit',
    description: 'Wir reagieren prompt auf Ihre Anfragen und sind bei Notfällen schnell vor Ort'
  },
  {
    icon: ThumbsUp,
    title: 'Qualitätsgarantie',
    description: 'Unsere Arbeit erfüllt höchste Qualitätsstandards und wird sorgfältig ausgeführt'
  },
  {
    icon: Shield,
    title: 'Zuverlässigkeit',
    description: 'Verlässlicher Service mit termingerechter Durchführung aller vereinbarten Arbeiten'
  },
  {
    icon: Euro,
    title: 'Transparente Preise',
    description: 'Faire und nachvollziehbare Preisgestaltung ohne versteckte Kosten'
  }
];

export default function HomePage() {
  return (
    <AnimatePresence>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 px-4 overflow-hidden">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="max-w-2xl"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Ihr zuverlässiger <span className="text-blue-700">Hausmeisterservice</span> in der Region
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Professionelle Dienstleistungen für Privathaushalte, Hausverwaltungen und Gewerbeimmobilien. 
                Wir sorgen dafür, dass Ihre Immobilie in bestem Zustand bleibt.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded font-medium"
                >
                  <Link href="/kontakt">
                    Kostenlos anfragen
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-2 border-blue-700 text-blue-700 hover:bg-blue-50 px-6 py-3 rounded font-medium"
                >
                  <Link href="/leistungen">
                    Unsere Leistungen
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/home/index-gardener.jpg"
                width={600}
                height={400}
                alt="Calbaza Hausmeisterservice"
                className="w-full h-auto object-cover rounded-xl"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section with Modern Design */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Unsere Dienstleistungen
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Wir bieten ein breites Spektrum an professionellen Hausmeisterservices für Ihre Immobilie
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="group relative bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden h-72"
                >
                  {/* Background Image with Blur Effect */}
                  <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-800/40 to-blue-700/20 z-10 opacity-70 group-hover:opacity-80 transition-opacity"></div>
                    {/* Placeholder for service image */}
                    <div className="w-full h-full bg-gray-200 group-hover:scale-105 transition-transform duration-700 relative overflow-hidden">
                      {/* This would be the actual image when available */}
                      <Image src={service.image} alt={service.title} layout="fill" objectFit="cover" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="relative z-20 h-full flex flex-col justify-end p-6 text-white">
                    <div className="bg-blue-300 bg-opacity-20 backdrop-blur-sm p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:translate-x-2 transition-transform">{service.title}</h3>
                    <p className="text-gray-100 text-sm group-hover:translate-x-2 transition-transform transition-delay-100">{service.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-12 text-center"
          >
            <Button
              asChild
              variant="outline"
              className="border-2 border-blue-700 text-blue-700 hover:bg-blue-50 px-6 py-3 rounded font-medium"
            >
              <Link href="/leistungen">
                Alle Leistungen ansehen
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Service Area (Einsatzgebiet) Section */}
      <section className="py-16 md:py-24 px-4 bg-gray-50 relative overflow-hidden">
        {/* Map pin decorative elements */}
        <div className="absolute top-20 left-10 text-blue-200 opacity-20">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" fill="currentColor"/>
            <path d="M12 22C16 17 20 13.4183 20 10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10C4 13.4183 8 17 12 22Z" fill="currentColor"/>
          </svg>
        </div>
        <div className="absolute bottom-10 right-20 text-blue-200 opacity-10 rotate-12">
          <svg width="180" height="180" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" fill="currentColor"/>
            <path d="M12 22C16 17 20 13.4183 20 10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10C4 13.4183 8 17 12 22Z" fill="currentColor"/>
          </svg>
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Unser Einsatzgebiet
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Calbaza Hausmeisterservice ist Ihr verlässlicher Partner in Freiburg und Umgebung. Unsere Dienstleistungen bieten wir in folgenden Gebieten an:
              </p>
              
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4 mb-8"
              >
                {['Freiburg', 'Emmendingen', 'Breisach', 'Bad Krozingen', 'Staufen', 'Kirchzarten', 'Dreisamtal', 'Kaiserstuhl'].map((area, index) => (
                  <motion.div 
                    key={index}
                    variants={fadeInUp}
                    className="flex items-center"
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-600 mr-2"></div>
                    <span className="text-gray-700">{area}</span>
                  </motion.div>
                ))}
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Button
                  asChild
                  variant="outline"
                  className="border-2 border-blue-700 text-blue-700 hover:bg-blue-50 px-6 py-3 rounded font-medium"
                >
                  <Link href="/einsatzgebiet">
                    Details zum Einsatzgebiet
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative h-[27rem] rounded-xl overflow-hidden shadow-2xl"
            >
              {/* Map Image */}
              <div className="absolute inset-0 bg-blue-100 flex items-center justify-center">
                {/* This would normally be your map image */}
                <div className="relative w-full h-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-200/50 to-blue-50/30 backdrop-blur-sm"></div>
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    <div className="w-full max-w-md">
                      <div className="relative rounded-xl overflow-hidden border-4 border-white shadow-lg">
                        <Image
                          src="/images/home/Freiburg_map.svg"
                          width={600}
                          height={400}
                          alt="Calbaza Hausmeisterservice Einsatzgebiet"
                          className="w-full h-auto object-cover"
                        />
                        {/* Freiburg marker pulse effect */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                          <div className="relative">
                            <div className="absolute -inset-4 rounded-full bg-blue-600/20 animate-ping"></div>
                            <div className="absolute -inset-8 rounded-full bg-blue-500/10"></div>
                            <div className="relative w-4 h-4 bg-blue-600 rounded-full border-2 border-white"></div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 backdrop-blur-md bg-white/80 p-3 rounded-lg shadow-sm text-center">
                        <p className="text-blue-700 font-medium">Raum Freiburg im Breisgau</p>
                        <p className="text-sm text-gray-600">Bis zu 30km Umkreis</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section - NEW */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
        {/* Decorative blurred circles */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full filter blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl opacity-10 translate-x-1/2 translate-y-1/2"></div>
        
        <div className="container mx-auto relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Ihre Vorteile
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Warum Sie sich für Calbaza Hausmeisterservice entscheiden sollten
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {benefits.map((benefit, index) => {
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Button
              asChild
              className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-medium shadow-lg shadow-blue-500/20"
            >
              <Link href="/ueber-uns">
                Mehr über uns erfahren
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-700 py-16 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Benötigen Sie unsere Dienste?
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              Kontaktieren Sie uns noch heute für ein unverbindliches Angebot oder eine Beratung. 
              Wir freuen uns darauf, Ihnen zu helfen!
            </p>
            <Button
              asChild
              className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-3 rounded-md font-medium text-lg"
            >
              <Link href="/kontakt">
                Jetzt Kontakt aufnehmen
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </AnimatePresence>
  );
} 