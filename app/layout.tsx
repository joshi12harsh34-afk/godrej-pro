import type { Metadata } from 'next';
import Script from 'next/script';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
  preload: true,
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: 'Sigma III GODREJ ARDEN | Premium 2/3/4 BHK Apartments in Greater Noida',
  description: 'Experience luxury living at Sigma III, Greater Noida. Premium 2, 3 & 4 BHK apartments starting from ₹1.63 Cr. World-class amenities, prime location. RERA Registered.',
  keywords: 'luxury apartments greater noida, sigma 3 residences, 3 bhk flats greater noida, premium apartments noida, 4 bhk apartments',
  authors: [{ name: 'Sigma III GODREJ ARDEN' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Sigma III GODREJ ARDEN | Premium 2/3/4 BHK Apartments in Greater Noida',
    description: 'Experience luxury living at Sigma III, Greater Noida. Premium apartments with world-class amenities. Starting from ₹1.63 Cr.',
    type: 'website',
    url: 'https://sigma3residences.com',
    images: ['/images/hero-bg.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sigma III GODREJ ARDEN | Premium Apartments in Greater Noida',
    description: 'Luxury 2, 3 & 4 BHK apartments at Sigma III, Greater Noida. Starting from ₹1.63 Cr.',
    images: ['/images/hero-bg.jpg'],
  },
  alternates: {
    canonical: 'https://sigma3residences.com',
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E🏢%3C/text%3E%3C/svg%3E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link rel="preload" href="/images/bannerimgg (1).jpg" as="image" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning className={`${inter.className} antialiased`}>
        <AnalyticsTracker />
        {children}
        <Script
          id="real-estate-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'RealEstateListing',
              name: 'Sigma III GODREJ ARDEN',
              description: 'Premium 2, 3 & 4 BHK luxury apartments in Sigma III, Greater Noida',
              url: 'https://sigma3residences.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Sigma III',
                addressLocality: 'Greater Noida',
                addressRegion: 'Uttar Pradesh',
                postalCode: '201310',
                addressCountry: 'IN',
              },
              offers: {
                '@type': 'Offer',
                priceCurrency: 'INR',
                price: '16300000',
                availability: 'https://schema.org/InStock',
              },
            }),
          }}
        />
        <Script
          id="organization-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Sigma III GODREJ ARDEN',
              url: 'https://sigma3residences.com',
              logo: 'https://sigma3residences.com/logo.png',
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-98765-43210',
                contactType: 'sales',
                areaServed: 'IN',
                availableLanguage: ['English', 'Hindi'],
              },
            }),
          }}
        />
        <Script
          id="local-business-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Sigma III GODREJ ARDEN',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Sigma III',
                addressLocality: 'Greater Noida',
                addressRegion: 'Uttar Pradesh',
                postalCode: '201310',
                addressCountry: 'IN',
              },
              telephone: '+91-98765-43210',
              openingHours: 'Mo-Sa 09:00-19:00',
            }),
          }}
        />
      </body>
    </html>
  );
}
