"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { sendContactEmail } from '../actions';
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

// Form schema using Zod for validation
const formSchema = z.object({
  name: z.string().min(2, { message: "Name muss mindestens 2 Zeichen lang sein." }),
  email: z.string().email({ message: "Bitte geben Sie eine gültige E-Mail-Adresse ein." }),
  phone: z.string().min(6, { message: "Telefonnummer muss mindestens 6 Zeichen lang sein." }),
  subject: z.string().min(3, { message: "Betreff muss mindestens 3 Zeichen lang sein." }),
  message: z.string().min(10, { message: "Nachricht muss mindestens 10 Zeichen lang sein." }),
});

// Contact information
const contactInfo = [
  {
    icon: MapPin,
    title: "Adresse",
    info: "Spitalgasse 5, 79206 Breisach am Rhein"
  },
  {
    icon: Phone,
    title: "Telefon",
    info: "+49 176 62738229"
  },
  {
    icon: Mail,
    title: "E-Mail",
    info: "info@calbaza-hms.de"
  },
  {
    icon: Clock,
    title: "Geschäftszeiten",
    info: "Mo-Fr: 8:00 - 18:00 Uhr"
  }
];

export default function ContactPageClient() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  
  // Initialize form with react-hook-form and zod validation
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  // Form submission handler
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setFormStatus('submitting');
    
    try {
      await sendContactEmail(values);
      setFormStatus('success');
      form.reset();
    } catch (error) {
      console.error("Error sending email:", error);
      setFormStatus('error');
    }
  }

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
              <span className="text-blue-700">Kontakt</span> aufnehmen
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Haben Sie Fragen oder möchten Sie ein Angebot erhalten? 
              Kontaktieren Sie uns – wir freuen uns auf Ihre Nachricht.
            </p>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 text-blue-200 opacity-10 rotate-12">
          <Mail size={120} />
        </div>
        <div className="absolute bottom-10 left-20 text-blue-200 opacity-10 -rotate-12">
          <Phone size={100} />
        </div>
      </section>

      {/* Contact Details and Form Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={inViewViewport}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
                Kontaktinformationen
              </h2>
              
              <div className="space-y-6 mb-10">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      viewport={inViewViewport}
                      className="flex items-start"
                    >
                      <div className="bg-blue-100 text-blue-700 p-3 rounded-lg flex-shrink-0 mr-4">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-800">{item.title}</h3>
                        <p className="text-gray-600">{item.info}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              
              {/* Map or additional information */}
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4">Schnelle Reaktion garantiert</h3>
                <p className="text-gray-600 mb-4">
                  Wir legen Wert auf schnelle und zuverlässige Kommunikation. In der Regel antworten 
                  wir innerhalb von 24 Stunden auf Ihre Anfrage.
                </p>
                <p className="text-gray-600">
                  Für dringende Angelegenheiten empfehlen wir Ihnen, uns telefonisch zu kontaktieren.
                </p>
              </div>
            </motion.div>
            
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={inViewViewport}
              className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Schreiben Sie uns
              </h2>
              
              {formStatus === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-100 rounded-lg p-6 text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="bg-green-100 rounded-full p-3">
                      <CheckCircle2 className="h-8 w-8 text-green-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-green-800 mb-2">Nachricht erfolgreich gesendet!</h3>
                  <p className="text-green-700 mb-4">
                    Vielen Dank für Ihre Kontaktaufnahme. 
                    Wir werden uns in Kürze mit Ihnen in Verbindung setzen.
                  </p>
                  <Button
                    onClick={() => setFormStatus('idle')}
                    variant="outline"
                    className="border-green-500 text-green-700 hover:bg-green-50"
                  >
                    Neue Nachricht verfassen
                  </Button>
                </motion.div>
              ) : formStatus === 'error' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-red-50 border border-red-100 rounded-lg p-6 text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="bg-red-100 rounded-full p-3">
                      <AlertCircle className="h-8 w-8 text-red-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-red-800 mb-2">Fehler beim Senden</h3>
                  <p className="text-red-700 mb-4">
                    Leider ist beim Versenden Ihrer Nachricht ein Fehler aufgetreten. 
                    Bitte versuchen Sie es erneut oder kontaktieren Sie uns telefonisch.
                  </p>
                  <Button
                    onClick={() => setFormStatus('idle')}
                    variant="outline"
                    className="border-red-500 text-red-700 hover:bg-red-50"
                  >
                    Erneut versuchen
                  </Button>
                </motion.div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Ihr Name" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">E-Mail</FormLabel>
                            <FormControl>
                              <Input placeholder="ihre-email@beispiel.de" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">Telefon</FormLabel>
                            <FormControl>
                              <Input placeholder="Ihre Telefonnummer" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">Betreff</FormLabel>
                            <FormControl>
                              <Input placeholder="Betreff Ihrer Nachricht" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700">Nachricht</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Ihre Nachricht an uns..." 
                              className="resize-none bg-gray-50" 
                              rows={6} 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="text-sm text-gray-500">
                      Mit dem Absenden dieses Formulars erklären Sie sich mit unserer <Link href="/datenschutz" className="text-blue-600 hover:underline">Datenschutzerklärung</Link> einverstanden.
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-blue-700 hover:bg-blue-800"
                      disabled={formStatus === 'submitting'}
                    >
                      {formStatus === 'submitting' ? (
                        <span className="flex items-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Wird gesendet...
                        </span>
                      ) : (
                        <span className="flex items-center justify-center">
                          <Send className="mr-2 h-5 w-5" />
                          Nachricht senden
                        </span>
                      )}
                    </Button>
                  </form>
                </Form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Additional Information Section - Office Hours */}
      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            variants={fadeInUp}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Wir sind für Sie da
            </h2>
            <p className="text-lg text-gray-600">
              Unsere Geschäftszeiten und Erreichbarkeit
            </p>
          </motion.div>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={inViewViewport}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {/* Office Hours Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
            >
              <div className="bg-blue-100 text-blue-700 p-3 rounded-lg inline-flex items-center justify-center mb-4">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Bürozeiten</h3>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span className="text-gray-600">Montag - Freitag:</span>
                  <span className="font-medium text-gray-800">8:00 - 18:00 Uhr</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-600">Samstag:</span>
                  <span className="font-medium text-gray-800">Nach Vereinbarung</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-600">Sonntag:</span>
                  <span className="font-medium text-gray-800">Geschlossen</span>
                </li>
              </ul>
            </motion.div>
            
            {/* Emergency Service Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
            >
              <div className="bg-blue-100 text-blue-700 p-3 rounded-lg inline-flex items-center justify-center mb-4">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Notdienst</h3>
              <p className="text-gray-600 mb-4">
                Für Vertragskunden bieten wir einen 24/7-Notdienst bei dringenden Problemen an.
              </p>
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                <p className="font-medium text-blue-700">Notfall-Hotline:</p>
                <p className="text-gray-800">+49 176 62738229</p>
              </div>
            </motion.div>
            
            {/* Response Time Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
            >
              <div className="bg-blue-100 text-blue-700 p-3 rounded-lg inline-flex items-center justify-center mb-4">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Reaktionszeiten</h3>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span className="text-gray-600">E-Mail-Anfragen:</span>
                  <span className="font-medium text-gray-800">24 Stunden</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-600">Telefon (Geschäftszeiten):</span>
                  <span className="font-medium text-gray-800">Sofort</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-600">Notfälle (Vertragskunden):</span>
                  <span className="font-medium text-gray-800">60-90 Minuten</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
} 
