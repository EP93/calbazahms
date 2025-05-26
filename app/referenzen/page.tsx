import React from 'react';
import type { Metadata } from 'next';
import ReferenzenContent from './components/ReferenzenContent';

export const metadata: Metadata = {
  title: 'Unsere Referenzen | Calbaza Hausmeisterservice',
  description: 'Erfahren Sie, was unsere Kunden über uns sagen und entdecken Sie erfolgreiche Projekte des Calbaza Hausmeisterservice in Freiburg und Umgebung.',
  keywords: ['Referenzen', 'Kundenbewertungen', 'Hausmeisterservice Freiburg', 'Projektbeispiele', 'Kundenzufriedenheit']
};

export default function ReferenzenPage() {
  return <ReferenzenContent />;
}