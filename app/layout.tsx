import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://granpark.com.br"),
  title: "Gran Park Estacionamento | Estacionamento e Lava-Jato no Centro de Recife",
  description:
    "Estacionamento seguro e lava-jato completo na Rua da Concórdia, 610-A, São José, Recife/PE. Próximo ao Mercado de São José e Pátio de São Pedro. Mensalista, diarista e lavagem automotiva.",
  keywords: [
    "estacionamento recife",
    "lava jato recife",
    "estacionamento centro recife",
    "estacionamento são josé recife",
    "lavagem automotiva recife",
    "gran park estacionamento",
  ],
  openGraph: {
    title: "Gran Park Estacionamento | Estacionamento e Lava-Jato no Centro de Recife",
    description:
      "Estacionamento seguro e lava-jato completo no centro de Recife. Mensalista, diarista e lavagem automotiva.",
    url: "https://granpark.com.br",
    siteName: "Gran Park Estacionamento",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Gran Park Estacionamento - Centro de Recife",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gran Park Estacionamento",
    description:
      "Estacionamento seguro e lava-jato completo no centro de Recife.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Gran Park Estacionamento",
  image: "/og.png",
  telephone: "+55-81-3224-9237",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua da Concórdia, 610-A",
    addressLocality: "Recife",
    addressRegion: "PE",
    postalCode: "50020-050",
    addressCountry: "BR",
  },
  sameAs: ["https://www.instagram.com/granpark.estacionamento"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${bebasNeue.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
