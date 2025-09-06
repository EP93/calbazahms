"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { 
  Briefcase, 
  Users, 
  ArrowRight, 
  Clock, 
  BadgeEuro,
  GraduationCap,
  CheckCircle2,
  Mail,
  MapPin,
  Heart,
  Trophy,
  Building,
  Scroll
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

// Job positions
const jobPositions = [
  {
    title: 'Hausmeister/in in Vollzeit (m/w/d)',
    type: 'Vollzeit',
    location: 'Freiburg im Breisgau',
    description: 'Für die Betreuung unserer Objekte in Freiburg und Umgebung suchen wir einen engagierten Hausmeister/in in Vollzeit, der/die unser Team verstärkt und eigenverantwortlich Immobilien betreut.',
    responsibilities: [
      'Regelmäßige Kontrolle und Instandhaltung technischer Anlagen',
      'Durchführung kleinerer Reparatur- und Wartungsarbeiten',
      'Pflege der Außenanlagen inklusive Grünflächen',
      'Reinigungsarbeiten in Gemeinschaftsbereichen',
      'Winterdienst und Gehwegreinigung',
      'Kommunikation mit Hausverwaltungen und Bewohnern'
    ],
    requirements: [
      'Abgeschlossene handwerkliche Ausbildung oder mehrjährige Erfahrung im Hausmeisterbereich',
      'Technisches Verständnis und handwerkliches Geschick',
      'Führerschein Klasse B und eigenes Fahrzeug',
      'Zuverlässigkeit, Selbstständigkeit und Verantwortungsbewusstsein',
      'Kundenorientiertes und freundliches Auftreten'
    ],
    benefits: [
      'Unbefristeter Arbeitsvertrag mit attraktiver Vergütung',
      'Umfassende Einarbeitung und regelmäßige Weiterbildungsmöglichkeiten',
      'Moderner, gut ausgestatteter Arbeitsplatz mit allen nötigen Werkzeugen',
      'Betriebliche Altersvorsorge und Gesundheitsförderung',
      'Wertschätzendes Arbeitsklima in einem motivierten Team'
    ],
    icon: Building
  },
  {
    title: 'Minijob Hausmeisterhelfer/in (m/w/d)',
    type: 'Teilzeit (Minijob - 520€/Monat)',
    location: 'Freiburg im Breisgau und Umgebung',
    description: 'Zur Unterstützung unseres Teams suchen wir zuverlässige Hausmeisterhelfer/innen auf Minijob-Basis (520€/Monat), die flexibel einsetzbar sind und bei der Betreuung unserer Objekte mithelfen.',
    responsibilities: [
      'Unterstützung bei Reinigungsarbeiten in Treppenhäusern und Gemeinschaftsräumen',
      'Mithilfe bei der Pflege von Außenanlagen und Grünflächen',
      'Kleinere Handwerkstätigkeiten und Reparaturen',
      'Unterstützung bei der Kontrolle und Wartung von Gebäuden',
      'Mithilfe bei Winterdienst und Gehwegreinigung'
    ],
    requirements: [
      'Handwerkliches Geschick und grundlegendes technisches Verständnis',
      'Zuverlässigkeit und Pünktlichkeit',
      'Führerschein Klasse B wünschenswert',
      'Selbstständige und sorgfältige Arbeitsweise',
      'Flexibilität bei den Einsatzzeiten'
    ],
    benefits: [
      'Flexible Arbeitszeiten nach Absprache',
      'Sicherer Minijob mit 520€ monatlich',
      'Möglichkeit zur dauerhaften Beschäftigung',
      'Angenehmes Arbeitsklima in einem freundlichen Team',
      'Perspektive auf Erhöhung der Stundenzahl nach Einarbeitung'
    ],
    icon: Clock
  }
];

// Company benefits
const companyBenefits = [
  {
    icon: Heart,
    title: 'Wertschätzung',
    description: 'Bei uns steht der Mensch im Mittelpunkt – wir schätzen jeden Mitarbeiter und fördern seine individuellen Stärken.'
  },
  {
    icon: Trophy,
    title: 'Entwicklungschancen',
    description: 'Wir bieten regelmäßige Weiterbildungen und die Möglichkeit, sich innerhalb des Unternehmens weiterzuentwickeln.'
  },
  {
    icon: Users,
    title: 'Teamgeist',
    description: 'Ein kollegiales Miteinander und gegenseitige Unterstützung prägen unsere Unternehmenskultur.'
  },
  {
    icon: BadgeEuro,
    title: 'Faire Vergütung',
    description: 'Wir bieten eine leistungsgerechte Bezahlung, pünktliche Gehaltszahlungen und Zusatzleistungen.'
  }
];

// Application process steps
const applicationSteps = [
  {
    step: 1,
    title: 'Bewerbung',
    description: 'Senden Sie uns Ihre Bewerbungsunterlagen (Anschreiben, Lebenslauf, Zeugnisse) per E-Mail oder Post.'
  },
  {
    step: 2,
    title: 'Erstgespräch',
    description: 'Bei gegenseitigem Interesse laden wir Sie zu einem persönlichen Kennenlerngespräch ein.'
  },
  {
    step: 3,
    title: 'Praktischer Test',
    description: 'Für bestimmte Positionen bieten wir einen Probetag an, um Ihre praktischen Fähigkeiten kennenzulernen.'
  },
  {
    step: 4,
    title: 'Einstellung',
    description: 'Bei erfolgreicher Bewerbung folgt der Arbeitsvertrag und eine strukturierte Einarbeitung.'
  }
];

export default function KarriereContent() {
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
              <span className="text-blue-700">Karriere</span> bei Calbaza
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Werden Sie Teil unseres Teams und gestalten Sie mit uns die Zukunft des Facility Managements.
              Entdecken Sie attraktive Jobmöglichkeiten in einem wachsenden Unternehmen.
            </p>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 text-blue-200 opacity-10 rotate-12">
          <Briefcase size={120} />
        </div>
        <div className="absolute bottom-10 left-20 text-blue-200 opacity-10 -rotate-12">
          <Users size={100} />
        </div>
      </section>

      {/* Current Openings Section */}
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
              Aktuelle Stellenangebote
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Wir suchen motivierte Mitarbeiter, die mit uns wachsen und unsere Kunden begeistern möchten
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            className="space-y-12"
          >
            {jobPositions.map((job, index) => {
              const Icon = job.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100"
                >
                  <div className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                      <div className="flex items-start">
                        <span className="bg-blue-100 text-blue-700 p-2 rounded-md mr-3 flex-shrink-0">
                          <Icon className="h-6 w-6" />
                        </span>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-800">{job.title}</h3>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2">
                            <span className="flex items-center text-gray-600 text-sm">
                              <Clock className="h-4 w-4 mr-1" />
                              {job.type}
                            </span>
                            <span className="flex items-center text-gray-600 text-sm">
                              <MapPin className="h-4 w-4 mr-1" />
                              {job.location}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button
                        asChild
                        className="bg-blue-700 hover:bg-blue-800 mt-4 md:mt-0"
                      >
                        <a href="#bewerbung">
                          Jetzt bewerben
                        </a>
                      </Button>
                    </div>
                    
                    <p className="text-gray-700 mb-6">{job.description}</p>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                          <Briefcase className="h-5 w-5 text-blue-700 mr-2" />
                          Aufgaben
                        </h4>
                        <ul className="space-y-2">
                          {job.responsibilities.map((item, i) => (
                            <li key={i} className="flex items-start">
                              <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                          <GraduationCap className="h-5 w-5 text-blue-700 mr-2" />
                          Anforderungen
                        </h4>
                        <ul className="space-y-2">
                          {job.requirements.map((item, i) => (
                            <li key={i} className="flex items-start">
                              <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                          <Heart className="h-5 w-5 text-blue-700 mr-2" />
                          Wir bieten
                        </h4>
                        <ul className="space-y-2">
                          {job.benefits.map((item, i) => (
                            <li key={i} className="flex items-start">
                              <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Application Process */}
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
              Bewerbungsprozess
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              So funktioniert unsere Bewerbung – einfach und transparent
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto"
          >
            {applicationSteps.map((item, index) => (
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

      {/* Why work with us */}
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
                Warum Calbaza?
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Bei Calbaza Hausmeisterservice bieten wir mehr als nur einen Arbeitsplatz. Wir schaffen ein Umfeld,
                in dem Sie sich persönlich und beruflich weiterentwickeln können.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Unser familiäres Betriebsklima, kombiniert mit professionellen Strukturen, macht uns zu
                einem attraktiven Arbeitgeber in der Region Freiburg.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {companyBenefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      viewport={{ once: true }}
                      className="bg-white rounded-lg p-5 shadow-md border border-gray-100 hover:border-blue-200 transition-all duration-300"
                    >
                      <div className="bg-blue-100 text-blue-700 p-3 rounded-lg inline-flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-gray-800">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </motion.div>
                  );
                })}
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
                src="/images/home/immo-wegmann-7cNw5DZAVkc-unsplash.jpg"
                alt="Calbaza Hausmeisterservice Team"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl font-bold text-white mb-2">Unser Team</h3>
                <p className="text-white/90">Motivierte Mitarbeiter sind unser größtes Kapital</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="bewerbung" className="py-16 md:py-24 px-4 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Jetzt bewerben
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Wir freuen uns auf Ihre Bewerbung und darauf, Sie kennenzulernen
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={inViewViewport}
            className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8 md:p-12 border border-gray-100"
          >
            <div className="text-center mb-8">
              <div className="bg-blue-100 text-blue-700 p-3 rounded-full inline-flex items-center justify-center mb-4">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Kontaktieren Sie uns</h3>
              <p className="text-gray-600">
                Senden Sie Ihre vollständigen Bewerbungsunterlagen (Anschreiben, Lebenslauf, Zeugnisse) per E-Mail an:
              </p>
              <p className="text-blue-700 font-semibold text-xl mt-4">karriere@calbaza-hms.de</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
              <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
                <Scroll className="h-5 w-5 text-blue-700 mr-2" />
                Ihre Bewerbung sollte enthalten:
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Anschreiben mit Angabe der gewünschten Position</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Lebenslauf</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Relevante Zeugnisse und Qualifikationsnachweise</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Frühestmöglicher Eintrittstermin</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Gehaltsvorstellung (bei Vollzeitstellen)</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 text-center text-gray-600">
              <p>Bitte beachten Sie, dass wir Ihre Bewerbungsunterlagen ausschließlich zum Zwecke des Bewerbungsverfahrens speichern und verarbeiten.</p>
              <p className="mt-2">Wir freuen uns darauf, von Ihnen zu hören!</p>
            </div>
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
              Haben Sie Fragen zu unseren Stellenangeboten?
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              Unser Team steht Ihnen gerne für weitere Informationen zur Verfügung. 
              Kontaktieren Sie uns telefonisch oder per E-Mail.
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
