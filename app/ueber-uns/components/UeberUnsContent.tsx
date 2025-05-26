"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { 
  Users, 
  Trophy, 
  Clock, 
  Heart, 
  Shield, 
  Award, 
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Wrench,
  Star
} from 'lucide-react';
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
      staggerChildren: 0.15
    }
  }
};

// Company values
const values = [
  {
    icon: Shield,
    title: 'Zuverlässigkeit',
    description: 'Wir stehen zu unserem Wort und erledigen alle Aufgaben termingerecht und gewissenhaft.'
  },
  {
    icon: Trophy,
    title: 'Qualität',
    description: 'Wir setzen auf höchste Qualitätsstandards bei allen durchgeführten Arbeiten.'
  },
  {
    icon: Heart,
    title: 'Kundenzufriedenheit',
    description: 'Die Zufriedenheit unserer Kunden steht für uns an erster Stelle.'
  },
  {
    icon: Clock,
    title: 'Flexibilität',
    description: 'Wir passen uns an Ihre individuellen Bedürfnisse und Zeitpläne an.'
  }
];

// Experience highlights
const experienceHighlights = [
  {
    number: '10+',
    label: 'Jahre Erfahrung',
  },
  {
    number: '200+',
    label: 'Zufriedene Kunden',
  },
  {
    number: '24/7',
    label: 'Notdienst verfügbar',
  },
  {
    number: '100%',
    label: 'Kundenempfehlungen',
  }
];

// Certifications & qualifications
const qualifications = [
  'Geprüfter Hausmeister nach IHK-Standard',
  'Zertifizierter Fachmann für Arbeitssicherheit',
  'Ausbildung im Bereich Sanitärtechnik',
  'Qualifikation für Heizungs- und Lüftungssysteme',
  'Fortbildung in moderner Gebäudetechnik',
  'Sachkundenachweis für Grünflächenpflege'
];

export default function UeberUnsContent() {
  return (
    <AnimatePresence>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 px-4 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Über <span className="text-blue-700">Calbaza Hausmeisterservice</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Lernen Sie uns besser kennen – Ihr zuverlässiger Partner für professionelle 
              Hausmeisterdienstleistungen im Raum Freiburg und Umgebung.
            </p>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 text-blue-200 opacity-10 rotate-12">
          <Users size={120} />
        </div>
        <div className="absolute bottom-10 left-20 text-blue-200 opacity-10 -rotate-12">
          <Wrench size={100} />
        </div>
      </section>

      {/* Company Story Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Unsere Geschichte
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Calbaza Hausmeisterservice wurde 2024 mit einer klaren Vision gegründet: hochwertige und 
                zuverlässige Hausmeisterdienste anzubieten, die über die Erwartungen unserer Kunden hinausgehen.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Was als kleines Familienunternehmen begann, hat sich zu einem vertrauenswürdigen Partner für 
                Privathaushalte, Hausverwaltungen und Gewerbeimmobilien in der Region Freiburg entwickelt.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Mit jahrelanger Erfahrung und einem engagierten Team bieten wir heute ein umfassendes 
                Leistungsspektrum an, das kontinuierlich erweitert wird, um den wachsenden Anforderungen 
                unserer Kunden gerecht zu werden.
              </p>
              <div className="flex flex-wrap gap-4">
                {experienceHighlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-blue-50 rounded-lg p-4 text-center flex-1 min-w-[130px] border border-blue-100"
                  >
                    <div className="text-3xl font-bold text-blue-700 mb-1">{highlight.number}</div>
                    <div className="text-sm text-gray-600">{highlight.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative h-[28rem] rounded-xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/home/index-gardener.jpg"
                alt="Calbaza Hausmeisterservice Team"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl font-bold text-white mb-2">Kompetenz & Erfahrung</h3>
                <p className="text-white/90">Unser Team steht für Qualität und Zuverlässigkeit</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Unser Team
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Die Menschen hinter Calbaza Hausmeisterservice – erfahren und engagiert für Ihren Erfolg
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {[
              {
                name: 'Alexander Müller',
                position: 'Geschäftsführer',
                description: 'Experte für Haustechnik mit über 15 Jahren Erfahrung in der Immobilienbranche.',
                imagePath: '/images/home/immo-wegmann-7cNw5DZAVkc-unsplash.jpg'
              },
              {
                name: 'Thomas Weber',
                position: 'Technischer Leiter',
                description: 'Spezialist für komplexe technische Anlagen und Notfallmanagement.',
                imagePath: '/images/home/maciej-karon-T719hFjv3mc-unsplash.jpg'
              },
              {
                name: 'Julia Schmidt',
                position: 'Kundenbetreuung',
                description: 'Ihre erste Ansprechpartnerin für alle Anfragen und Terminvereinbarungen.',
                imagePath: '/images/home/towfiqu-barbhuiya--9gPKrsbGmc-unsplash.jpg'
              }
            ].map((person, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-xl shadow-md overflow-hidden group"
              >
                <div className="relative h-64">
                  <Image
                    src={person.imagePath}
                    alt={person.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-700 transition-colors">{person.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{person.position}</p>
                  <p className="text-gray-600">{person.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values & Philosophy Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-blue-700 rounded-xl overflow-hidden shadow-2xl p-8 text-white relative order-2 lg:order-1"
            >
              {/* Decorative pattern */}
              <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
                <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M100 0H0V100H100V0Z" fill="white"/>
                  <path d="M0 20H100M0 40H100M0 60H100M0 80H100M20 0V100M40 0V100M60 0V100M80 0V100" stroke="white" strokeWidth="2"/>
                </svg>
              </div>
              
              <h3 className="text-2xl font-bold mb-6 relative z-10">Unser Leitbild</h3>
              <p className="text-lg text-white/90 mb-6 relative z-10">
              &quot;Wir streben danach, durch erstklassige Hausmeisterdienstleistungen die Lebens- und Arbeitsqualität 
                unserer Kunden zu verbessern und gleichzeitig den Wert und die Funktionalität ihrer Immobilien langfristig zu erhalten.&quot;
              </p>
              <div className="relative z-10">
                <h4 className="font-semibold text-lg mb-4">Unsere Prinzipien:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 mr-2 mt-1 flex-shrink-0" />
                    <span>Respektvoller Umgang mit Kunden, Mitarbeitern und Partnern</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 mr-2 mt-1 flex-shrink-0" />
                    <span>Nachhaltige und umweltbewusste Arbeitsweise</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 mr-2 mt-1 flex-shrink-0" />
                    <span>Transparente Kommunikation und Preisgestaltung</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 mr-2 mt-1 flex-shrink-0" />
                    <span>Kontinuierliche Weiterbildung unseres Teams</span>
                  </li>
                </ul>
              </div>
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="order-1 lg:order-2"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Unsere Werte
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Diese Grundwerte prägen unsere tägliche Arbeit und die Beziehung zu unseren Kunden.
                Sie sind das Fundament unseres Erfolgs und unserer Unternehmenskultur.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {values.map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <motion.div
                      key={index}
                      variants={fadeInUp}
                      className="bg-white rounded-lg p-6 shadow-md border border-gray-100 hover:border-blue-200 transition-all duration-300"
                    >
                      <div className="bg-blue-100 text-blue-700 p-3 rounded-lg inline-flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-gray-800">{value.title}</h3>
                      <p className="text-gray-600">{value.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Qualifications Section */}
      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-3xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Qualifikationen & Zertifizierungen
              </h2>
              <p className="text-lg text-gray-600">
                Wir investieren kontinuierlich in die Weiterbildung unseres Teams, um Ihnen stets den besten Service zu bieten
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {qualifications.map((qualification, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-start"
                  >
                    <div className="bg-blue-100 text-blue-700 p-1 rounded-full flex-shrink-0 mr-3">
                      <Award className="h-5 w-5" />
                    </div>
                    <p className="text-gray-700">{qualification}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                viewport={{ once: true }}
                className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100"
              >
                <div className="flex items-start">
                  <Star className="h-5 w-5 text-blue-700 mr-2 mt-1 flex-shrink-0" />
                  <p className="text-gray-700">
                    Alle unsere Mitarbeiter nehmen regelmäßig an Schulungen und Weiterbildungen teil, 
                    um mit den neuesten Technologien und Methoden vertraut zu bleiben.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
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
              Warum Calbaza wählen?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Überzeugende Gründe, die uns zum idealen Partner für Ihre Immobilie machen
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Shield,
                title: 'Erfahrung & Verlässlichkeit',
                description: 'Über 10 Jahre Erfahrung mit nachweislich zufriedenen Kunden in der Region Freiburg.'
              },
              {
                icon: Users,
                title: 'Kompetentes Team',
                description: 'Unser qualifiziertes Personal verfügt über alle notwendigen Fachkenntnisse und Zertifizierungen.'
              },
              {
                icon: Clock,
                title: 'Schnelle Reaktionszeiten',
                description: 'Bei Notfällen sind wir schnell zur Stelle – mit unserem 24/7 Notdienst für Vertragskunden.'
              },
              {
                icon: Briefcase,
                title: 'Maßgeschneiderte Lösungen',
                description: 'Wir entwickeln individuell angepasste Servicekonzepte für Ihre spezifischen Anforderungen.'
              },
              {
                icon: Trophy,
                title: 'Qualitätsgarantie',
                description: 'Wir stehen für die Qualität unserer Arbeit ein und sorgen für Ihre vollständige Zufriedenheit.'
              },
              {
                icon: Wrench,
                title: 'Umfassendes Leistungsspektrum',
                description: 'Von der Haustechnik bis zur Grünflächenpflege – alles aus einer Hand.'
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, transition: { duration: 0.3 } }}
                  className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:border-blue-200 transition-all duration-300"
                >
                  <div className="bg-blue-100 text-blue-700 p-3 rounded-lg inline-flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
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
              Bereit, mit uns zusammenzuarbeiten?
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              Kontaktieren Sie uns noch heute für ein unverbindliches Angebot. Wir freuen uns darauf, 
              Sie kennenzulernen und Ihre Anforderungen zu besprechen.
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
    </AnimatePresence>
  );
} 