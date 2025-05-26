import { Metadata } from 'next';
import UeberUnsContent from './components/UeberUnsContent';

export const metadata: Metadata = {
  title: 'Über Uns | Calbaza Hausmeisterservice',
  description: 'Lernen Sie Calbaza Hausmeisterservice kennen - Ihr zuverlässiger Partner für professionelle Hausmeisterdienstleistungen im Raum Freiburg.',
  openGraph: {
    title: 'Über Uns | Calbaza Hausmeisterservice',
    description: 'Lernen Sie Calbaza Hausmeisterservice kennen - Ihr zuverlässiger Partner für professionelle Hausmeisterdienstleistungen im Raum Freiburg.',
    images: ['/images/og/ueber-uns.jpg'],
  },
};

export default function UeberUnsPage() {
  return <UeberUnsContent />;
}