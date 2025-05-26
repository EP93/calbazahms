import type { Metadata } from 'next';
import HomePage from '@/app/components/HomePage';

export const metadata: Metadata = {
  title: 'Calbaza Hausmeisterservice | Professioneller Hausmeisterservice im Raum Freiburg',
  description: 'Ihr zuverlässiger Hausmeisterservice für Privathaushalte, Hausverwaltungen und Gewerbeimmobilien in Freiburg und Umgebung.',
  keywords: ['Hausmeisterservice', 'Freiburg', 'Haustechnik', 'Gartenpflege', 'Reinigung', 'Hausmeisterdienste'],
  authors: [{ name: 'Calbaza Hausmeisterservice' }],
  creator: 'Malinovskiy Consulting',
  publisher: 'Malinovskiy Consulting',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: 'https://calbaza-hms.de',
    siteName: 'Calbaza Hausmeisterservice',
    title: 'Calbaza Hausmeisterservice | Professioneller Hausmeisterservice im Raum Freiburg',
    description: 'Ihr zuverlässiger Hausmeisterservice für Privathaushalte, Hausverwaltungen und Gewerbeimmobilien in Freiburg und Umgebung.',
    images: [
      {
        url: '/images/home/index-gardener.jpg',
        width: 1200,
        height: 630,
        alt: 'Calbaza Hausmeisterservice Freiburg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calbaza Hausmeisterservice | Professioneller Hausmeisterservice im Raum Freiburg',
    description: 'Ihr zuverlässiger Hausmeisterservice für Privathaushalte, Hausverwaltungen und Gewerbeimmobilien in Freiburg und Umgebung.',
    images: ['/images/home/index-gardener.jpg'],
    creator: '@calbazahms',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  alternates: {
    canonical: 'https://calbaza-hms.de',
  },
  formatDetection: {
    telephone: true,
    date: true,
    address: true,
    email: true,
    url: true,
  },
  category: 'Dienstleistungen',
  metadataBase: new URL('https://calbaza-hms.de'),
};

export default function Page() {
  return <HomePage />;
}