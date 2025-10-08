import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/auth/auth-provider";
import { ThemeProvider } from "../components/theme-provider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "NATIAG Producciones S.A.S - Mantenimiento Eléctrico, Audio/Video, Espectáculos y Publicidad",
    template: "%s | NATIAG Producciones S.A.S"
  },
  description: "NATIAG Producciones S.A.S en Puerto Colombia, Atlántico. Especialistas en mantenimiento y reparación de equipos eléctricos, comercio de audio/video, espectáculos musicales en vivo y servicios de publicidad. NIT: 901657976-1",
  keywords: [
    "mantenimiento eléctrico Puerto Colombia",
    "reparación equipos eléctricos Atlántico",
    "equipos audio video Puerto Colombia",
    "espectáculos musicales en vivo",
    "publicidad Puerto Colombia",
    "NATIAG Producciones",
    "servicios eléctricos especializados",
    "comercio audio video",
    "eventos musicales Atlántico",
    "marketing digital Puerto Colombia",
    "instalaciones eléctricas",
    "equipos sonido profesional",
    "producción musical",
    "servicios publicitarios",
    "mantenimiento preventivo eléctrico",
    "tecnología audio video",
    "espectáculos en vivo Colombia",
    "publicidad integral"
  ],
  authors: [{ name: "NATIAG Producciones S.A.S" }],
  creator: "NATIAG Producciones S.A.S",
  publisher: "NATIAG Producciones S.A.S",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://natiag-producciones.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://natiag-producciones.com',
    title: 'NATIAG Producciones S.A.S - Mantenimiento Eléctrico, Audio/Video, Espectáculos y Publicidad',
    description: 'Especialistas en mantenimiento eléctrico, equipos audio/video, espectáculos musicales y publicidad en Puerto Colombia, Atlántico. Tecnología de vanguardia y servicios profesionales.',
    siteName: 'NATIAG Producciones S.A.S',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'NATIAG Producciones S.A.S - Servicios Tecnológicos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NATIAG Producciones S.A.S - Mantenimiento Eléctrico, Audio/Video, Espectáculos y Publicidad',
    description: 'Especialistas en mantenimiento eléctrico, equipos audio/video, espectáculos musicales y publicidad en Puerto Colombia, Atlántico.',
    images: ['/twitter-image.jpg'],
    creator: '@natiagproducciones',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "NATIAG Producciones S.A.S",
              "alternateName": "NATIAG Producciones",
              "url": "https://natiag-producciones.com",
              "logo": "https://natiag-producciones.com/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "areaServed": "CO",
                "availableLanguage": "Spanish"
              },
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Calle 8, Cra 5 89",
                "addressLocality": "Puerto Colombia",
                "addressRegion": "Atlántico",
                "addressCountry": "CO"
              },
              "taxID": "901657976-1",
              "foundingDate": "2020",
              "description": "Especialistas en mantenimiento y reparación de equipos eléctricos, comercio de audio/video, espectáculos musicales en vivo y servicios de publicidad",
              "serviceArea": {
                "@type": "GeoCircle",
                "geoMidpoint": {
                  "@type": "GeoCoordinates",
                  "latitude": "10.9878",
                  "longitude": "-74.9547"
                },
                "geoRadius": "50000"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Servicios NATIAG Producciones",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Mantenimiento y Reparación Especializado de Equipos Eléctricos",
                      "description": "Servicios especializados de mantenimiento preventivo y correctivo de equipos eléctricos industriales y comerciales"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Comercio de Equipos de Audio y Video",
                      "description": "Venta especializada de equipos y aparatos de sonido y video para establecimientos y eventos profesionales"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Espectáculos Musicales en Vivo",
                      "description": "Producción y gestión integral de espectáculos musicales y eventos en vivo"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Servicios de Publicidad",
                      "description": "Servicios integrales de publicidad, marketing digital y branding corporativo"
                    }
                  }
                ]
              },
              "sameAs": [
                "https://www.facebook.com/natiagproducciones",
                "https://www.instagram.com/natiagproducciones",
                "https://www.linkedin.com/company/natiag-producciones"
              ]
            })
          }}
        />
        
        {/* Additional SEO Meta Tags */}
        <meta name="theme-color" content="#f59e0b" />
        <meta name="msapplication-TileColor" content="#f59e0b" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Natia Premium Events" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <AuthProvider>
            <div className="min-h-screen bg-black dark:bg-black light:from-slate-50 light:via-blue-50 light:to-slate-100">
              <main>{children}</main>
              <Footer />
            </div>
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
