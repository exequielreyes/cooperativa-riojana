import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
// import { ChatBot } from "@/components/ChatBot";

const SITE_URL = "https://cooperativariojana.ar";
const SITE_TITLE =
  "Cooperativa Riojana Ltda. | Servicios de Sepelio, Consumo y Talleres en La Rioja";
const SITE_DESCRIPTION =
  "Cooperativa Riojana Ltda. Más de 50 años acompañando a las familias de La Rioja con servicios de sepelio, consumo, talleres comunitarios y portal online para socios.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Cooperativa Riojana",
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Cooperativa Riojana",
    "Cooperativa Riojana Ltda",
    "La Rioja",
    "servicios de sepelio La Rioja",
    "consumo",
    "talleres comunitarios",
    "portal de socios",
    "cooperativismo La Rioja",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: "Cooperativa Riojana",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/logo_nuevo_2.png",
        alt: "Cooperativa Riojana Ltda.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/logo_nuevo_2.png"],
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Cooperativa Riojana",
    alternateName: "Cooperativa Riojana Ltda.",
    url: SITE_URL,
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Cooperativa Riojana Ltda.",
    alternateName: "Cooperativa Riojana",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    telephone: "+54-380-442-4499",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Dorrego 63",
      addressLocality: "La Rioja",
      addressRegion: "La Rioja",
      postalCode: "5300",
      addressCountry: "AR",
    },
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <Providers>
          {children}
          {/* <ChatBot /> */}
        </Providers>
      </body>
    </html>
  );
}
