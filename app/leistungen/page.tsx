import { Metadata } from 'next';
import LeistungenContent from './components/LeistungenContent';

export const metadata: Metadata = {
  title: 'Leistungen | Calbaza Hausmeisterservice',
  description: 'Entdecken Sie unser umfassendes Angebot an professionellen Hausmeisterdienstleistungen für Privathaushalte, Hausverwaltungen und Gewerbeimmobilien.',
  openGraph: {
    title: 'Leistungen | Calbaza Hausmeisterservice',
    description: 'Professionelle Hausmeisterdienste, Haustechnik, Gartenpflege und Reinigungsarbeiten für Ihre Immobilie.',
    images: ['/images/og/leistungen.jpg'],
  }
};

export default function LeistungenPage() {
  return <LeistungenContent />;
}