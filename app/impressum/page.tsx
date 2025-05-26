import { Metadata } from 'next';
import ImpressumContent from './components/impressum-content';

export const metadata: Metadata = {
  title: 'Impressum | Calbaza Hausmeisterservice',
  description: 'Rechtliche Informationen und Kontaktdaten des Calbaza Hausmeisterservice in Freiburg.',
};

export default function ImpressumPage() {
  return <ImpressumContent />;
}