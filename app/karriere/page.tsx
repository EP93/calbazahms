import { Metadata } from 'next';
import KarriereContent from './components/karriere-content';

export const metadata: Metadata = {
  title: 'Karriere | Calbaza Hausmeisterservice',
  description: 'Aktuelle Stellenangebote und Karrieremöglichkeiten bei Calbaza Hausmeisterservice in Freiburg. Werden Sie Teil unseres engagierten Teams!',
};

export default function KarrierePage() {
  return <KarriereContent />;
}