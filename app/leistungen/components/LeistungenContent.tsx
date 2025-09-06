"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { 
  Hammer, 
  Wrench, 
  Droplet, 
  Leaf, 
  Construction, 
  Snowflake,
  ShowerHead,
  Paintbrush,
  KeyRound,
  CheckCircle2,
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

// Main service categories with detailed descriptions
const mainServices = [
  {
    icon: Hammer,
    title: 'Hausmeisterdienste',
    description: 'Unser Kerngeschäft: Zuverlässige und professionelle Hausmeisterdienste für Wohn- und Gewerbeimmobilien. Wir übernehmen regelmäßige Kontrollen, beheben kleinere Defekte und sorgen für einen reibungslosen Betrieb Ihrer Immobilie.',
    image: '/images/home/index-gardener.jpg',
    details: [
      'Regelmäßige Objektbegehungen und Sichtkontrollen',
      'Funktionsprüfungen von technischen Anlagen',
      'Kleinreparaturen und Instandhaltungsarbeiten',
      'Pflege von Gemeinschaftsräumen und -flächen',
      'Schlüsselverwaltung und Notdienst'
    ]
  },
  {
    icon: Wrench,
    title: 'Haustechnik',
    description: 'Professionelle Wartung und Reparatur technischer Anlagen in Ihrer Immobilie. Unsere Fachleute kümmern sich um die Instandhaltung der gesamten Haustechnik, von der Heizungsanlage bis zur Elektroinstallation.',
    image: '/images/home/immo-wegmann-7cNw5DZAVkc-unsplash.jpg',
    details: [
      'Wartung und Überwachung von Heizungsanlagen',
      'Kontrolle und Reparatur von Sanitäranlagen',
      'Überprüfung elektrischer Installationen',
      'Wartung von Lüftungs- und Klimaanlagen',
      'Koordination von Fachfirmen bei komplexen Reparaturen'
    ]
  },
  {
    icon: Leaf,
    title: 'Gartenpflege',
    description: 'Wir sorgen für gepflegte und ansprechende Außenanlagen. Von der regelmäßigen Rasenpflege bis zur Gestaltung und Pflege von Grünflächen – wir halten Ihre Außenbereiche in Topzustand.',
    image: '/images/home/maciej-karon-T719hFjv3mc-unsplash.jpg',
    details: [
      'Regelmäßiges Rasenmähen und Kantenschnitt',
      'Hecken- und Strauchschnitt nach Bedarf',
      'Unkrautbeseitigung und Beetpflege',
      'Laub- und Grünschnittentsorgung',
      'Baumschnitt und -pflege (durch Fachfirmen)',
      'Bewässerung von Grünanlagen in Trockenperioden'
    ]
  },
  {
    icon: Droplet,
    title: 'Reinigung',
    description: 'Sauberkeit ist unser Markenzeichen. Mit unseren gründlichen Reinigungsarbeiten sorgen wir für ein gepflegtes Erscheinungsbild Ihrer Immobilie – innen wie außen.',
    image: '/images/home/towfiqu-barbhuiya--9gPKrsbGmc-unsplash.jpg',
    details: [
      'Regelmäßige Treppenhausreinigung',
      'Grund- und Unterhaltsreinigung von Gemeinschaftsflächen',
      'Reinigung von Kellergängen und Aufzügen',
      'Fassaden- und Glasreinigung',
      'Entfernung von Graffiti und Verschmutzungen',
      'Gehwegreinigung und Winterdienst'
    ]
  }
];

// Additional specialized services
const specializedServices = [
  {
    icon: Construction,
    title: 'Handwerkskoordination',
    description: 'Wir sind Ihre zentrale Anlaufstelle und koordinieren Handwerker bei komplexeren Reparaturen oder Renovierungen.'
  },
  {
    icon: Snowflake,
    title: 'Winterdienst',
    description: 'Zuverlässiger Winterdienst mit Schneeräumung und Streudienst für sichere Wege in der kalten Jahreszeit.'
  },
  {
    icon: ShowerHead,
    title: 'Sanitäranlagen',
    description: 'Wartung und Reparatur von sanitären Anlagen wie WCs, Waschbecken, Duschen und Abflüssen.'
  },
  {
    icon: Paintbrush,
    title: 'Malerarbeiten',
    description: 'Kleinere Ausbesserungsarbeiten und Malerarbeiten für ein frisches Erscheinungsbild.'
  },
  {
    icon: KeyRound,
    title: 'Schlüsseldienst',
    description: 'Verwaltung von Schließanlagen und Notöffnungen bei verlorenen Schlüsseln.'
  }
];

export default function LeistungenContent() {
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
              Unsere <span className="text-blue-700">Leistungen</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Entdecken Sie unser umfassendes Angebot an professionellen Hausmeisterdienstleistungen. 
              Wir bieten maßgeschneiderte Lösungen für Privathaushalte, Hausverwaltungen und Gewerbeimmobilien.
            </p>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 text-blue-200 opacity-10 rotate-12">
          <Hammer size={120} />
        </div>
        <div className="absolute bottom-10 left-20 text-blue-200 opacity-10 -rotate-12">
          <Wrench size={100} />
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Hauptleistungen
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Unsere Kernkompetenzen im Überblick – maßgeschneidert für Ihre individuellen Bedürfnisse
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            className="space-y-16"
          >
            {mainServices.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className={`grid grid-cols-1 ${isEven ? 'lg:grid-cols-[1fr_1.3fr]' : 'lg:grid-cols-[1.3fr_1fr]'} gap-12 items-center`}
                >
                  {/* Image Side */}
                  <div className={`${!isEven && 'lg:order-2'}`}>
                    <div className="relative rounded-xl overflow-hidden shadow-xl h-72 lg:h-96">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 p-6">
                        <div className="bg-blue-600 bg-opacity-90 backdrop-blur-sm p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Content Side */}
                  <div className={`${!isEven && 'lg:order-1'}`}>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                      <span className="bg-blue-100 text-blue-700 p-2 rounded-md mr-3">
                        <Icon className="h-6 w-6" />
                      </span>
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6 text-lg">
                      {service.description}
                    </p>
                    <ul className="space-y-3">
                      {service.details.map((detail, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-blue-600 mr-2 mt-1 flex-shrink-0">
                            <CheckCircle2 className="h-5 w-5" />
                          </span>
                          <span className="text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Specialized Services */}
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
              Weitere Spezialleistungen
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Neben unseren Hauptleistungen bieten wir auch diese spezialisierten Dienste an
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {specializedServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:border-blue-200 transition-all duration-300"
                >
                  <div className="bg-blue-100 text-blue-700 p-3 rounded-lg inline-flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Service Process Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              So arbeiten wir
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Von der Anfrage bis zur Ausführung – unser effektiver Prozess für Ihre Zufriedenheit
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto"
          >
            {[
              {
                step: 1,
                title: 'Anfrage',
                description: 'Kontaktieren Sie uns mit Ihrem Anliegen. Wir nehmen alle Details zu Ihrem Bedarf auf.'
              },
              {
                step: 2,
                title: 'Beratung',
                description: 'Wir beraten Sie persönlich und erstellen ein maßgeschneidertes Angebot.'
              },
              {
                step: 3,
                title: 'Planung',
                description: 'Nach Auftragserteilung planen wir den Einsatz und koordinieren alle nötigen Ressourcen.'
              },
              {
                step: 4,
                title: 'Ausführung',
                description: 'Termingerechte und professionelle Durchführung der vereinbarten Leistungen.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="relative"
              >
                {/* Step number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-700 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10">
                  {item.step}
                </div>
                {/* Content */}
                <div className="bg-white rounded-xl border border-gray-100 shadow-md p-6 pt-10 h-full hover:border-blue-200 transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                {/* Connector line (except for last item) */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-8 w-8 h-0.5 bg-blue-300">
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-blue-700 rounded-full"></div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-700 py-16 md:py-20 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Bereit für professionelle Unterstützung?
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              Kontaktieren Sie uns noch heute für ein unverbindliches Angebot oder eine kostenlose Beratung.
              Wir erstellen gerne ein individuelles Konzept für Ihre Immobilie.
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
