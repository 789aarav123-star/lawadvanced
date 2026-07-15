import { Playfair_Display, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Advanced Law Associates | Criminal, Civil & Corporate Law in Kathmandu',
    template: '%s | Advanced Law Associates',
  },
  description:
    'Advanced Law Associates in Tinkune, Kathmandu — experienced legal counsel for criminal cases, civil disputes, company registration, and corporate compliance. Call 984-9087251.',
  openGraph: {
    title: 'Advanced Law Associates | Kathmandu Legal Services',
    description: 'Criminal, civil, and corporate law in Kathmandu. Call 984-9087251.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Advanced Law Associates',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable} ${ibmPlexMono.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  );
}
