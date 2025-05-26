import type { Metadata } from 'next';
import EinsatzgebietContent from './components/EinsatzgebietContent';

export const metadata: Metadata = {
  title: 'Einsatzgebiet | Calbaza Hausmeisterservice Freiburg',
  description: 'Entdecken Sie unser Einsatzgebiet: Freiburg, Emmendingen, Breisach und Umgebung. Professioneller Hausmeisterservice mit lokalem Fokus.',
  keywords: ['Hausmeisterservice Freiburg', 'Hausmeister Emmendingen', 'Facility Management Breisach', 'Einsatzgebiet Hausmeister Freiburg'],
};

export default function EinsatzgebietPage() {
  return <EinsatzgebietContent />;
}