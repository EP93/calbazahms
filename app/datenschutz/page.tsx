import { Metadata } from 'next';
import DatenschutzContent from './components/datenschutz-content';

export const metadata: Metadata = {
  title: 'Datenschutz | Calbaza Hausmeisterservice',
  description: 'Informationen zum Datenschutz und zur Verwendung Ihrer Daten bei Calbaza Hausmeisterservice in Freiburg.',
};

export default function DatenschutzPage() {
  return <DatenschutzContent />;
}