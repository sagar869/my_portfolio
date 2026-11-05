import './globals.css';
import { Inter_Tight, JetBrains_Mono, Syne } from 'next/font/google';
import { metadata as siteMetadata } from '../data';

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  style: ['normal', 'italic'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

export const metadata = {
  ...siteMetadata,
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  verification: {
    google: 'GtIx61Fh46KHZerzkUdry8YchwTgx7EMz-via7t6pHM',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sagar Singh',
  jobTitle: 'Senior Flutter Developer & AI Systems Architect',
  url: 'https://sagarsingh.dev',
  email: 'imsinghsagar@gmail.com',
  telephone: '+918591771347',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mumbai',
    addressCountry: 'India',
  },
  sameAs: [
    'https://www.linkedin.com/in/sagar-singh-6126601b0/',
    'https://github.com/sagarsingh11',
  ],
  knowsAbout: [
    'Flutter',
    'Dart',
    'AI & Local LLM Integration (Ollama)',
    'Agora RTC Video & Voice Telehealth',
    'Clean Architecture & BLoC',
    'GeoServer GIS Mapping Systems',
    'Enterprise Cross-Platform Architecture',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Alchemy Tecchsol India',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${interTight.variable} ${jetbrainsMono.variable} ${syne.variable}`}
    >
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta
          name="google-site-verification"
          content="GtIx61Fh46KHZerzkUdry8YchwTgx7EMz-via7t6pHM"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-pitch text-offwhite relative antialiased selection:bg-signal selection:text-black font-mono">
        {children}
      </body>
    </html>
  );
}
