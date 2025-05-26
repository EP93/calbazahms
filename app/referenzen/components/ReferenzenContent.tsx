"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { 
  MessageSquare, 
  Star, 
  ArrowRight, 
  CalendarCheck, 
  Building, 
  Home,
  Award,
  CheckCircle2,
  Quote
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

// Testimonials data
const testimonials = [
  {
    name: "Michael Wagner",
    position: "Geschäftsführer, Wagner Immobilien GmbH",
    quote: "Wir arbeiten seit über einem Jahr mit Calbaza Hausmeisterservice zusammen und sind äußerst zufrieden. Das Team reagiert schnell auf Anfragen, arbeitet zuverlässig und liefert stets hervorragende Ergebnisse. Eine echte Entlastung für unsere Hausverwaltung!",
    rating: 5,
    image: "/images/home/immo-wegmann-7cNw5DZAVkc-unsplash.jpg",
    category: "Gewerbe"
  },
  {
    name: "Sabine Müller",
    position: "Eigentümerin einer Wohnanlage in Freiburg",
    quote: "Nach schlechten Erfahrungen mit anderen Dienstleistern bin ich froh, mit Calbaza einen zuverlässigen Partner gefunden zu haben. Besonders die Gartenpflege und die regelmäßigen Kontrollen geben mir ein gutes Gefühl, dass meine Immobilie in guten Händen ist.",
    rating: 5,
    image: "/images/home/maciej-karon-T719hFjv3mc-unsplash.jpg",
    category: "Privat"
  },
  {
    name: "Thomas Schneider",
    position: "Vorsitzender WEG Sonnenhof",
    quote: "Die Zusammenarbeit mit Calbaza Hausmeisterservice hat die Qualität unserer Wohnanlage deutlich verbessert. Das Team ist freundlich, kompetent und flexibel bei Sonderwünschen. Besonders schätzen wir die transparente Kommunikation und faire Preisgestaltung.",
    rating: 5,
    image: "/images/home/towfiqu-barbhuiya--9gPKrsbGmc-unsplash.jpg",
    category: "WEG"
  },
  {
    name: "Claudia Schmidt",
    position: "Inhaberin, Schmidt Apotheke",
    quote: "Für unsere Apotheke benötigten wir einen zuverlässigen Hausmeisterservice, der auch kurzfristig verfügbar ist. Mit Calbaza haben wir genau das gefunden. Besonders bei technischen Notfällen waren sie schnell zur Stelle und haben professionell geholfen.",
    rating: 5,
    image: "/images/home/index-gardener.jpg",
    category: "Gewerbe"
  },
];

// Project examples
const projectExamples = [
  {
    title: "Komplette Betreuung Wohnanlage 'Sonnenblick'",
    description: "Umfassende Hausmeisterdienste für eine Wohnanlage mit 45 Einheiten, inklusive Gartenpflege, Treppenhausreinigung und technischer Wartung.",
    image: "/images/home/index-gardener.jpg",
    category: "Wohnanlage",
    location: "Freiburg-Rieselfeld"
  },
  {
    title: "Technische Betreuung Bürogebäude",
    description: "Regelmäßige Wartung und Instandhaltung aller technischen Anlagen in einem modernen Bürokomplex mit 4 Etagen.",
    image: "/images/home/immo-wegmann-7cNw5DZAVkc-unsplash.jpg",
    category: "Gewerbeimmobilie",
    location: "Freiburg-Innenstadt"
  },
  {
    title: "Gartenpflege Mehrfamilienhaus",
    description: "Ganzjährige professionelle Pflege einer 800 m² großen Gartenanlage mit Rasenflächen, Hecken und Zierbepflanzungen.",
    image: "/images/home/maciej-karon-T719hFjv3mc-unsplash.jpg", 
    category: "Privatkunde",
    location: "Emmendingen"
  }
];

// Statistics
const statistics = [
  { value: '95%', label: 'Kundenzufriedenheit' },
  { value: '100+', label: 'Betreute Objekte' },
  { value: '10+', label: 'Jahre Erfahrung' },
  { value: '24/7', label: 'Notdienst' }
];

export default function ReferenzenContent() {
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
              Unsere <span className="text-blue-700">Referenzen</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Erfahren Sie, was unsere Kunden über uns sagen und überzeugen Sie sich von der 
              Qualität unserer Arbeit anhand erfolgreicher Projekte.
            </p>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 text-blue-200 opacity-10 rotate-12">
          <MessageSquare size={120} />
        </div>
        <div className="absolute bottom-10 left-20 text-blue-200 opacity-10 -rotate-12">
          <Star size={100} />
        </div>
      </section>

      {/* Testimonials Section */}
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
              Was unsere Kunden sagen
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Authentische Bewertungen und Erfahrungsberichte unserer zufriedenen Kunden
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300 hover:border-blue-200"
              >
                <div className="p-6 md:p-8 relative">
                  {/* Quote icon */}
                  <div className="absolute top-6 right-6 text-blue-100">
                    <Quote size={36} />
                  </div>
                  
                  {/* Content */}
                  <div className="flex flex-col h-full">
                    <div className="mb-4">
                      {/* Category badge */}
                      <span className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full mb-4">
                        {testimonial.category}
                      </span>
                      
                      {/* Stars */}
                      <div className="flex mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                      
                      {/* Quote */}
                      <p className="text-gray-700 mb-6 italic relative">
                      &quot;{testimonial.quote}&quot;
                      </p>
                    </div>
                    
                    {/* Author info */}
                    <div className="mt-auto flex items-center">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4 flex-shrink-0 border-2 border-blue-100">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600">{testimonial.position}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 md:py-20 px-4 bg-blue-700 text-white relative overflow-hidden">
        {/* Decorative blurred circles */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>
        
        <div className="container mx-auto relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Zahlen, die für sich sprechen
            </h2>
            <p className="text-lg text-blue-100 max-w-3xl mx-auto">
              Unsere Erfolge in Zahlen - das Ergebnis unserer langjährigen Erfahrung und konstanten Qualität
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {statistics.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm w-20 h-20 rounded-full mb-4">
                  <span className="text-2xl md:text-3xl font-bold">{stat.value}</span>
                </div>
                <p className="text-lg text-blue-100">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Project Examples Section */}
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
              Projektbeispiele
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Einblicke in erfolgreiche Projekte, die wir für unsere Kunden umgesetzt haben
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projectExamples.map((project, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-xl shadow-md overflow-hidden group h-full flex flex-col"
              >
                {/* Project image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                  
                  {/* Category and location badges */}
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                    <span className="bg-blue-700 text-white text-xs font-medium px-2.5 py-1 rounded-full">
                      {project.category}
                    </span>
                    <span className="bg-white/80 backdrop-blur-sm text-gray-800 text-xs font-medium px-2.5 py-1 rounded-full flex items-center">
                      <Building className="h-3 w-3 mr-1" />
                      {project.location}
                    </span>
                  </div>
                </div>
                
                {/* Project content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-blue-700 transition-colors">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  
                  {/* Project details */}
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-center text-sm text-gray-500">
                      <CalendarCheck className="h-4 w-4 mr-2 text-blue-700" />
                      <span>Laufendes Projekt seit 2023</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust Factors Section */}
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
              Warum Kunden uns vertrauen
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Gründe, warum sich Kunden immer wieder für den Calbaza Hausmeisterservice entscheiden
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: CheckCircle2,
                title: "Termintreue und Zuverlässigkeit",
                description: "Wir halten uns konsequent an vereinbarte Termine und stehen zu unseren Zusagen."
              },
              {
                icon: Award,
                title: "Qualität der Ausführung",
                description: "Jede Arbeit wird mit höchster Sorgfalt und nach professionellen Standards durchgeführt."
              },
              {
                icon: Building,
                title: "Erfahrung mit verschiedenen Immobilientypen",
                description: "Von Einfamilienhäusern bis zu großen Wohnanlagen – wir kennen die spezifischen Anforderungen."
              },
              {
                icon: Home,
                title: "Persönliche Betreuung",
                description: "Jeder Kunde erhält einen festen Ansprechpartner, der die Besonderheiten seines Objekts kennt."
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

      {/* Customer Quote Highlight */}
      <section className="py-16 md:py-20 px-4 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 text-blue-200 opacity-30 transform rotate-180">
          <Quote size={180} />
        </div>
        <div className="absolute bottom-0 left-0 text-blue-200 opacity-30">
          <Quote size={120} />
        </div>
        
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-xl shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-blue-700"></div>
            <div className="relative z-10">
              <p className="text-xl md:text-2xl text-gray-700 italic mb-8 leading-relaxed">
                &quot;Der Calbaza Hausmeisterservice ist für uns als Hausverwaltung Gold wert. Die Kommunikation ist hervorragend, Probleme werden schnell und effizient gelöst, und die Bewohner unserer Objekte sind durchweg zufrieden. Eine Zusammenarbeit, die wir jederzeit weiterempfehlen.&quot;
              </p>
              <div className="flex items-center">
                <div className="mr-4">
                  <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                    <Building className="h-8 w-8 text-blue-700" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">Andreas Berger</h4>
                  <p className="text-gray-600">Berger Immobilienverwaltung GmbH</p>
                </div>
              </div>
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
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Überzeugen Sie sich selbst!
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              Kontaktieren Sie uns für ein unverbindliches Angebot und erfahren Sie, wie wir auch 
              Ihre Immobilie optimal betreuen können.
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