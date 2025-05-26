import React from 'react';
import { Metadata } from 'next';
import ContactPageClient from './components/ContactPageClient';

export const metadata: Metadata = {
  title: 'Kontakt - Calbaza Hausmeisterservice',
  description: 'Kontaktieren Sie Calbaza Hausmeisterservice in Freiburg. Wir stehen Ihnen für alle Anfragen rund um Hausmeisterdienstleistungen zur Verfügung.',
  openGraph: {
    title: 'Kontakt - Calbaza Hausmeisterservice',
    description: 'Kontaktieren Sie Calbaza Hausmeisterservice in Freiburg. Wir stehen Ihnen für alle Anfragen rund um Hausmeisterdienstleistungen zur Verfügung.',
    url: 'https://calbazahms.de/kontakt',
    siteName: 'Calbaza Hausmeisterservice',
    locale: 'de_DE',
    type: 'website',
  },
};

export default function KontaktPage() {
  return <ContactPageClient />;
}