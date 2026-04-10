"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, FileText, Building, Shield } from 'lucide-react';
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

export default function ImpressumContent() {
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
              <span className="text-blue-700">Impressum</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Rechtliche Informationen und Kontaktdaten
            </p>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 text-blue-200 opacity-10 rotate-12">
          <FileText size={120} />
        </div>
        <div className="absolute bottom-10 left-20 text-blue-200 opacity-10 -rotate-12">
          <Shield size={100} />
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8 md:p-12"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-100 text-blue-700 p-2 rounded-md mr-3">
                <Building className="h-5 w-5" />
              </span>
              Angaben gemäß § 5 TMG
            </h2>
            
            <div className="mb-8">
              <p className="text-lg font-medium text-gray-800">
                Calbaza Hausmeisterservice
              </p>
              <p className="text-gray-700">
                Inhaber: Leon Calbaza
              </p>
              <address className="not-italic text-gray-700 mt-4">
                <div className="flex items-start mb-3">
                  <MapPin className="h-5 w-5 mr-2 mt-0.5 text-blue-700 flex-shrink-0" />
                  <div>
                    Spitalgasse 5<br />
                    79206 Breisach am Rhein<br />
                    Deutschland
                  </div>
                </div>
                <div className="flex items-center mb-3">
                  <Phone className="h-5 w-5 mr-2 text-blue-700 flex-shrink-0" />
                  <span>+49 176 62738229</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-2 text-blue-700 flex-shrink-0" />
                  <span>leon.calbaza@calbaza-hms.de</span>
                </div>
              </address>
            </div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="space-y-6"
            >
              <motion.div variants={fadeInUp}>
                <h2 className="text-xl font-bold text-gray-800 mb-3">Handelsregister</h2>
                <p className="text-gray-700 mb-4">
                  Eingetragen im Handelsregister beim Amtsgericht Freiburg<br />
                  Registernummer: HRA 12345
                </p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <h2 className="text-xl font-bold text-gray-800 mb-3">Umsatzsteuer-ID</h2>
                <p className="text-gray-700 mb-4">
                  Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
                  DE123456789
                </p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <h2 className="text-xl font-bold text-gray-800 mb-3">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
                <p className="text-gray-700 mb-4">
                  Leon Calbaza<br />
                  Spitalgasse 5<br />
                  79206 Breisach am Rhein
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="p-6 bg-gray-50 rounded-lg border border-gray-100">
                <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-blue-700" />
                  Haftungsausschluss
                </h3>
                
                <h4 className="font-semibold text-gray-800 mt-4 mb-2">Haftung für Inhalte</h4>
                <p className="text-gray-700 mb-4 text-sm">
                  Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
                </p>

                <h4 className="font-semibold text-gray-800 mt-4 mb-2">Haftung für Links</h4>
                <p className="text-gray-700 text-sm">
                  Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <h2 className="text-xl font-bold text-gray-800 mb-3">Urheberrecht</h2>
                <p className="text-gray-700 mb-4 text-sm">
                  Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <h2 className="text-xl font-bold text-gray-800 mb-3">Streitschlichtung</h2>
                <p className="text-gray-700 mb-4">
                  Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: 
                  <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline ml-1">
                    https://ec.europa.eu/consumers/odr/
                  </a>.<br/><br/>
                  Unsere E-Mail-Adresse finden Sie oben im Impressum.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <p className="text-gray-500 text-sm mt-8 border-t border-gray-100 pt-4">
                  Stand: Mai 2025
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
