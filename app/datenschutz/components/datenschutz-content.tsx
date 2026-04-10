"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Shield, Lock, Eye, Clock, UserCheck, Database, AlertTriangle } from 'lucide-react';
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

export default function DatenschutzContent() {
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
              <span className="text-blue-700">Datenschutzerklärung</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Informationen zum Schutz und zur Verarbeitung Ihrer personenbezogenen Daten
            </p>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 text-blue-200 opacity-10 rotate-12">
          <Lock size={120} />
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
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-xl shadow-md p-8 md:p-12 mb-10">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="bg-blue-100 text-blue-700 p-2 rounded-md mr-3">
                  <Database className="h-5 w-5" />
                </span>
                Verantwortlicher für die Datenverarbeitung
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
            </div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="space-y-10"
            >
              <motion.div variants={fadeInUp} className="bg-white rounded-xl shadow-md p-8 md:p-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="bg-blue-100 text-blue-700 p-2 rounded-md mr-3">
                    <Shield className="h-5 w-5" />
                  </span>
                  Allgemeine Hinweise zum Datenschutz
                </h2>
                <p className="text-gray-700 mb-4">
                  Der Schutz Ihrer personenbezogenen Daten ist uns ein wichtiges Anliegen. Wir verarbeiten Ihre Daten ausschließlich im Einklang mit den gesetzlichen Bestimmungen, insbesondere der EU-Datenschutz-Grundverordnung (DSGVO) und dem Bundesdatenschutzgesetz (BDSG).
                </p>
                <p className="text-gray-700 mb-4">
                  In dieser Datenschutzerklärung informieren wir Sie über die Verarbeitung Ihrer personenbezogenen Daten bei der Nutzung unserer Website sowie bei der Inanspruchnahme unserer Dienstleistungen.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-white rounded-xl shadow-md p-8 md:p-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="bg-blue-100 text-blue-700 p-2 rounded-md mr-3">
                    <Eye className="h-5 w-5" />
                  </span>
                  Erhebung und Verarbeitung personenbezogener Daten
                </h2>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Beim Besuch unserer Website</h3>
                <p className="text-gray-700 mb-4">
                  Bei jedem Zugriff auf unsere Website werden automatisch Informationen an den Server unserer Website gesendet. Diese werden vorübergehend in einem Logfile gespeichert und umfassen:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>IP-Adresse des anfragenden Rechners</li>
                  <li>Datum und Uhrzeit des Zugriffs</li>
                  <li>Name und URL der abgerufenen Datei</li>
                  <li>Website, von der aus der Zugriff erfolgte (Referrer-URL)</li>
                  <li>Verwendeter Browser und ggf. das Betriebssystem Ihres Rechners</li>
                </ul>
                <p className="text-gray-700 mb-6">
                  Die Verarbeitung erfolgt zu dem Zweck, die Nutzung der Website zu ermöglichen (Verbindungsaufbau), die Systemsicherheit und -stabilität dauerhaft zu gewährleisten und die Optimierung unseres Internetangebots zu ermöglichen sowie zu internen statistischen Zwecken. Die Rechtsgrundlage für diese Verarbeitung ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse folgt aus den oben aufgelisteten Zwecken zur Datenerhebung.
                </p>

                <h3 className="text-xl font-semibold text-gray-800 mb-3">Bei Nutzung unseres Kontaktformulars</h3>
                <p className="text-gray-700 mb-4">
                  Wenn Sie unser Kontaktformular nutzen, erheben wir folgende personenbezogene Daten:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                  <li>Name</li>
                  <li>E-Mail-Adresse</li>
                  <li>Telefonnummer (optional)</li>
                  <li>Inhalt Ihrer Nachricht</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  Diese Daten werden ausschließlich zum Zweck der Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Die Rechtsgrundlage hierfür ist Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung) sowie Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Bearbeitung Ihrer Anfrage).
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-white rounded-xl shadow-md p-8 md:p-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="bg-blue-100 text-blue-700 p-2 rounded-md mr-3">
                    <Clock className="h-5 w-5" />
                  </span>
                  Speicherdauer und Löschung
                </h2>
                <p className="text-gray-700 mb-4">
                  Wir speichern Ihre personenbezogenen Daten nur so lange, wie es für die Zwecke, für die sie verarbeitet werden, erforderlich ist. Die Daten werden gelöscht, sobald sie für die verfolgten Zwecke nicht mehr erforderlich sind.
                </p>
                <p className="text-gray-700 mb-4">
                  Daten, die bei der Nutzung des Kontaktformulars erhoben werden, werden nach abschließender Bearbeitung Ihrer Anfrage gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen oder die weitere Aufbewahrung zu Beweiszwecken erforderlich ist.
                </p>
                <p className="text-gray-700 mb-4">
                  Kundendaten, die im Rahmen einer Vertragsbeziehung anfallen, bewahren wir bis zum Ablauf der gesetzlichen Gewährleistungs- und Verjährungsfristen auf. Darüber hinaus speichern wir Ihre Daten, solange wir dazu aufgrund gesetzlicher Nachweis- und Aufbewahrungspflichten verpflichtet sind (z.B. nach HGB, AO).
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-white rounded-xl shadow-md p-8 md:p-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="bg-blue-100 text-blue-700 p-2 rounded-md mr-3">
                    <UserCheck className="h-5 w-5" />
                  </span>
                  Ihre Rechte
                </h2>
                <p className="text-gray-700 mb-4">
                  Als betroffene Person haben Sie folgende Rechte:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-3">
                  <li><strong>Auskunftsrecht (Art. 15 DSGVO):</strong> Sie haben das Recht, Auskunft über die von uns zu Ihrer Person gespeicherten Daten zu erhalten.</li>
                  <li><strong>Recht auf Berichtigung (Art. 16 DSGVO):</strong> Sie können die Berichtigung unrichtiger oder die Vervollständigung Ihrer bei uns gespeicherten personenbezogenen Daten verlangen.</li>
                  <li><strong>Recht auf Löschung (Art. 17 DSGVO):</strong> Sie haben das Recht, die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen, soweit nicht die Verarbeitung zur Ausübung des Rechts auf freie Meinungsäußerung und Information, zur Erfüllung einer rechtlichen Verpflichtung, aus Gründen des öffentlichen Interesses oder zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich ist.</li>
                  <li><strong>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO):</strong> Sie können die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten verlangen.</li>
                  <li><strong>Recht auf Datenübertragbarkeit (Art. 20 DSGVO):</strong> Sie haben das Recht, Ihre personenbezogenen Daten in einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten oder die Übermittlung an einen anderen Verantwortlichen zu verlangen.</li>
                  <li><strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Sie haben das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit gegen die Verarbeitung Ihrer personenbezogenen Daten, die aufgrund von Art. 6 Abs. 1 lit. e oder f DSGVO erfolgt, Widerspruch einzulegen.</li>
                  <li><strong>Recht auf Widerruf der datenschutzrechtlichen Einwilligungserklärung:</strong> Sie haben das Recht, Ihre datenschutzrechtliche Einwilligungserklärung jederzeit zu widerrufen. Durch den Widerruf der Einwilligung wird die Rechtmäßigkeit der aufgrund der Einwilligung bis zum Widerruf erfolgten Verarbeitung nicht berührt.</li>
                  <li><strong>Beschwerderecht bei einer Aufsichtsbehörde (Art. 77 DSGVO):</strong> Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren, wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten gegen die DSGVO verstößt.</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  Zur Ausübung Ihrer Rechte können Sie sich jederzeit an uns unter den oben angegebenen Kontaktdaten wenden.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-white rounded-xl shadow-md p-8 md:p-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="bg-blue-100 text-blue-700 p-2 rounded-md mr-3">
                    <AlertTriangle className="h-5 w-5" />
                  </span>
                  Cookies und Webanalyse
                </h2>
                <p className="text-gray-700 mb-4">
                  Unsere Website verwendet Cookies. Das sind kleine Textdateien, die auf Ihrem Endgerät gespeichert werden. Einige sind technisch notwendig (sog. Session-Cookies), während andere der Verbesserung Ihres Nutzungserlebnisses dienen.
                </p>
                <p className="text-gray-700 mb-4">
                  <strong>Technisch notwendige Cookies:</strong> Diese Cookies sind für die Funktionsfähigkeit unserer Website erforderlich. Sie gewährleisten grundlegende Funktionen und ermöglichen beispielsweise das Speichern der bevorzugten Sprache oder die Warenkorbfunktion. Die Rechtsgrundlage für diese Cookies ist Art. 6 Abs. 1 lit. f DSGVO.
                </p>
                <p className="text-gray-700 mb-4">
                  <strong>Analyse-Cookies:</strong> Zur kontinuierlichen Verbesserung unseres Angebots setzen wir Analyse-Tools ein, die Daten in pseudonymisierter Form erheben und speichern. Diese Daten ermöglichen es uns, Statistiken über die Nutzung unserer Website zu erstellen. Die Rechtsgrundlage hierfür ist Ihre Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO.
                </p>
                <p className="text-gray-700 mb-4">
                  Sie können Ihren Browser so einstellen, dass er Sie über das Setzen von Cookies informiert und Cookies nur im Einzelfall erlaubt, die Annahme von Cookies für bestimmte Fälle oder generell ausschließt sowie das automatische Löschen der Cookies beim Schließen des Browsers aktiviert. Bei der Deaktivierung von Cookies kann die Funktionalität dieser Website eingeschränkt sein.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-white rounded-xl shadow-md p-8 md:p-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="bg-blue-100 text-blue-700 p-2 rounded-md mr-3">
                    <Lock className="h-5 w-5" />
                  </span>
                  Datensicherheit
                </h2>
                <p className="text-gray-700 mb-4">
                  Wir treffen nach Maßgabe des Art. 32 DSGVO unter Berücksichtigung des Stands der Technik, der Implementierungskosten und der Art, des Umfangs, der Umstände und der Zwecke der Verarbeitung sowie der unterschiedlichen Eintrittswahrscheinlichkeit und Schwere des Risikos für die Rechte und Freiheiten natürlicher Personen, geeignete technische und organisatorische Maßnahmen, um ein dem Risiko angemessenes Schutzniveau zu gewährleisten.
                </p>
                <p className="text-gray-700 mb-4">
                  Zu den Maßnahmen gehören insbesondere die Sicherung der Vertraulichkeit, Integrität und Verfügbarkeit von Daten durch Kontrolle des physischen Zugangs zu den Daten, sowie des sie betreffenden Zugriffs, der Eingabe, Weitergabe, der Sicherung der Verfügbarkeit und ihrer Trennung. Des Weiteren haben wir Verfahren eingerichtet, die eine Wahrnehmung von Betroffenenrechten, Löschung von Daten und Reaktion auf Gefährdung der Daten gewährleisten.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-white rounded-xl shadow-md p-8 md:p-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="bg-blue-100 text-blue-700 p-2 rounded-md mr-3">
                    <Clock className="h-5 w-5" />
                  </span>
                  Aktualität und Änderung dieser Datenschutzerklärung
                </h2>
                <p className="text-gray-700 mb-4">
                  Diese Datenschutzerklärung ist aktuell gültig und hat den Stand Mai 2025.
                </p>
                <p className="text-gray-700 mb-4">
                  Aufgrund der Weiterentwicklung unserer Website und Angebote darüber oder aufgrund geänderter gesetzlicher beziehungsweise behördlicher Vorgaben kann es notwendig werden, diese Datenschutzerklärung zu ändern. Die jeweils aktuelle Datenschutzerklärung kann jederzeit auf dieser Website abgerufen werden.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
