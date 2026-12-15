import type { Metadata } from "next";
import Script from "next/script";

import "../styles/main.css";
import "../styles/krishora.css";

import { BRAND, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Krishora Technologies | AI Automation & LLM Studio",
    template: "%s | Krishora",
  },
  description:
    "Krishora Technologies builds production-grade AI automation, custom LLMs, and smart software systems to streamline enterprise workflows and drive growth.",
  keywords: [
    "AI automation company Mumbai",
    "LLM development company India",
    "Enterprise AI solutions",
    "RAG development studio",
    "Custom AI software development",
    "Autonomous AI agents",
    "Business workflow automation",
    "Generative AI consulting",
  ],
  authors: [{ name: "Krishora Technologies", url: SITE_URL }],
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Krishora Technologies | AI Automation & LLM Studio",
    description:
      "Production-grade AI systems, custom LLMs, and intelligent automation engineered to scale business workflows.",
    url: SITE_URL,
    siteName: "Krishora Technologies",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Krishora Technologies - AI Automation & LLM Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishora Technologies | AI Automation & LLM Studio",
    description:
      "Production-grade AI systems, custom LLMs, and intelligent automation engineered to scale business workflows.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

import CustomCursor from "@/components/CustomCursor";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import GlobalNav from "@/components/GlobalNav";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const globalSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "SoftwareCompany"],
        "@id": `${SITE_URL}/#organization`,
        name: BRAND.name,
        alternateName: ["Krishora", "Krishora Technologies", "Krishora Tech"],
        legalName: BRAND.legalName,
        url: SITE_URL,
        hasMap: BRAND.mapsUrl,
        logo: `${SITE_URL}/logo.png`,
        image: `${SITE_URL}/og-image.jpg`,
        description:
          "Krishora Technologies is a premier AI automation and custom LLM development studio based in Mumbai, India. We architect production-grade AI systems, enterprise RAG pipelines, and autonomous workflows.",
        disambiguatingDescription: BRAND.disambiguatingDescription,
        telephone: BRAND.phone,
        email: BRAND.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: BRAND.address.street,
          addressLocality: BRAND.address.city,
          addressRegion: BRAND.address.state,
          postalCode: BRAND.address.postalCode,
          addressCountry: BRAND.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BRAND.geo.latitude,
          longitude: BRAND.geo.longitude,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: BRAND.phone,
          contactType: "customer service",
          areaServed: "Worldwide",
          availableLanguage: ["en", "hi", "mr"],
        },
        sameAs: BRAND.socials,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Krishora Technologies",
        alternateName: ["Krishora", "Krishora Tech"],
        description: "Premier AI Automation & LLM Development Studio",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#service-llm`,
        serviceType: "Custom LLM Application Development",
        name: "Custom LLM Development & Fine-Tuning",
        provider: { "@id": `${SITE_URL}/#organization` },
        description:
          "Domain-specific Large Language Model fine-tuning (LoRA/QLoRA), private hosting, and high-throughput inference optimization.",
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#service-automation`,
        serviceType: "Enterprise AI Automation Systems",
        name: "AI Workflow & Business Process Automation",
        provider: { "@id": `${SITE_URL}/#organization` },
        description:
          "End-to-end intelligent automation pipelines connecting ERPs, databases, and customer communication channels.",
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#service-rag`,
        serviceType: "Retrieval-Augmented Generation (RAG)",
        name: "Enterprise RAG & Semantic Vector Search",
        provider: { "@id": `${SITE_URL}/#organization` },
        description:
          "Context-aware enterprise search pipelines with hybrid BM25 and dense vector retrieval, eliminating model hallucinations.",
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#service-agents`,
        serviceType: "Autonomous AI Agents",
        name: "Autonomous AI Agents & Swarms",
        provider: { "@id": `${SITE_URL}/#organization` },
        description:
          "Multi-agent autonomous systems for multi-step reasoning, automated decision-making, and self-healing task execution.",
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@200;400;700&family=Bruno+Ace+SC&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <Script
          id="schema-org-global"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(globalSchema),
          }}
        />
      </head>
      <body>
        <CustomCursor />
        <GlobalNav />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
