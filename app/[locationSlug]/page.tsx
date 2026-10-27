import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";
import { getAllPosts } from "@/lib/blog";
import { getAllLocationPages, getLocationPageBySlug } from "@/lib/locations";
import { BRAND, getCanonicalUrl, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  const pages = getAllLocationPages();
  return pages.map((page) => ({
    locationSlug: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locationSlug: string }>;
}): Promise<Metadata> {
  const resolved = await params;
  const page = getLocationPageBySlug(resolved.locationSlug);

  if (!page) {
    return {
      title: "Location Not Found",
    };
  }

  const canonicalUrl = getCanonicalUrl(`/${page.slug}`);

  return {
    title: page.title,
    description: page.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${page.h1} - Krishora Technologies`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.metaDescription,
      images: ["/og-image.jpg"],
    },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ locationSlug: string }>;
}) {
  const resolved = await params;
  const page = getLocationPageBySlug(resolved.locationSlug);

  if (!page) {
    notFound();
  }

  const canonicalUrl = getCanonicalUrl(`/${page.slug}`);
  const allLocations = getAllLocationPages().filter(
    (p) => p.slug !== page.slug,
  );
  const recentPosts = getAllPosts().slice(0, 3);

  // JSON-LD Schemas: LocalBusiness, Service, FAQPage, BreadcrumbList
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${canonicalUrl}#localbusiness`,
    name: `${BRAND.name} - ${page.city}`,
    alternateName: BRAND.shortName,
    url: canonicalUrl,
    telephone: BRAND.phone,
    email: BRAND.email,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og-image.jpg`,
    priceRange: "$$",
    description: page.metaDescription,
    disambiguatingDescription: BRAND.disambiguatingDescription,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${page.city} Hub, ${page.businessDistricts[0]}`,
      addressLocality: page.city,
      addressRegion: page.state,
      postalCode: page.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: page.coordinates.latitude,
      longitude: page.coordinates.longitude,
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
    areaServed: page.businessDistricts.map((district) => ({
      "@type": "AdministrativeArea",
      name: `${district}, ${page.city}`,
    })),
    sameAs: BRAND.socials,
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    serviceType: page.serviceCategory,
    name: page.h1,
    description: page.directAnswerSnippet,
    provider: {
      "@id": `${canonicalUrl}#localbusiness`,
    },
    areaServed: {
      "@type": "City",
      name: page.city,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${page.city} AI & Engineering Services`,
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom LLM & Agent Development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Enterprise Workflow Automation",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Enterprise RAG Pipeline Integration",
          },
        },
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: `${page.city} Services`,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--bg-primary, #ffffff)",
        paddingTop: "120px",
        paddingBottom: "100px",
        color: "var(--text-primary, #0f172a)",
      }}
    >
      {/* Inject Structured Data */}
      <Script
        id={`schema-local-${page.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <Script
        id={`schema-service-${page.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Script
        id={`schema-faq-${page.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id={`schema-breadcrumb-${page.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 24px" }}>
        {/* Breadcrumb Navigation Trail */}
        <nav
          aria-label="Breadcrumb"
          id="breadcrumb-nav"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.875rem",
            color: "var(--text-muted, #64748b)",
            marginBottom: "36px",
          }}
        >
          <Link
            href="/"
            id="breadcrumb-home-link"
            style={{
              color: "var(--accent-1, #2563eb)",
              textDecoration: "none",
            }}
          >
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span style={{ color: "var(--text-muted, #64748b)" }}>Locations</span>
          <span aria-hidden="true">/</span>
          <span
            style={{ color: "var(--text-primary, #0f172a)", fontWeight: 600 }}
          >
            {page.city}
          </span>
        </nav>

        {/* Hero Section with strictly ONE <h1> */}
        <header style={{ marginBottom: "56px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "999px",
              background: "rgba(37, 99, 235, 0.08)",
              border: "1px solid rgba(37, 99, 235, 0.2)",
              color: "var(--accent-1, #2563eb)",
              fontSize: "0.85rem",
              fontWeight: 600,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#22c55e",
                display: "inline-block",
              }}
            />
            {page.serviceCategory} • {page.city}, {page.state}
          </div>

          <h1
            id="location-primary-heading"
            style={{
              fontFamily: "var(--font-display, 'Oswald', sans-serif)",
              fontSize: "clamp(32px, 5.5vw, 68px)",
              fontWeight: 700,
              lineHeight: 1.15,
              marginBottom: "24px",
              color: "var(--text-primary, #0f172a)",
              textWrap: "balance",
            }}
          >
            {page.h1}
          </h1>

          <p
            style={{
              fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
              color: "var(--text-muted, #475569)",
              lineHeight: 1.6,
              maxWidth: "850px",
              marginBottom: "36px",
            }}
          >
            {page.heroSub}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
            <Link
              href="/#contact"
              id="location-cta-primary-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "14px 28px",
                backgroundColor: "var(--accent-1, #2563eb)",
                color: "#ffffff",
                fontWeight: 600,
                borderRadius: "10px",
                textDecoration: "none",
                fontSize: "1rem",
                boxShadow: "0 10px 25px -5px rgba(37, 99, 235, 0.4)",
              }}
            >
              Consult with Our {page.city} Engineers
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <a
              href={`tel:${BRAND.phone}`}
              id="location-cta-call-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "14px 24px",
                backgroundColor: "var(--bg-secondary, #f0f5ff)",
                border: "1px solid rgba(37, 99, 235, 0.2)",
                color: "var(--text-primary, #0f172a)",
                fontWeight: 600,
                borderRadius: "10px",
                textDecoration: "none",
                fontSize: "1rem",
              }}
            >
              Call {BRAND.phone}
            </a>
          </div>
        </header>

        {/* PHASE 4 DIRECT ANSWER SNIPPET (DEFINITION BLOCK) */}
        <section
          id="direct-answer-snippet"
          aria-labelledby="snippet-label"
          style={{
            background:
              "linear-gradient(135deg, rgba(37, 99, 235, 0.05) 0%, rgba(147, 51, 234, 0.03) 100%)",
            border: "1px solid rgba(59, 130, 246, 0.2)",
            borderRadius: "16px",
            padding: "32px",
            marginBottom: "56px",
            boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.04)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "14px",
            }}
          >
            <span
              id="snippet-label"
              style={{
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                fontWeight: 700,
                color: "var(--accent-1, #2563eb)",
              }}
            >
              Direct Overview • Search & AI Definition
            </span>
          </div>

          <p
            id="snippet-text"
            style={{
              fontSize: "1.15rem",
              lineHeight: 1.75,
              color: "#1e293b",
              fontWeight: 400,
            }}
          >
            {page.directAnswerSnippet}
          </p>
        </section>

        {/* Commercial Districts Served */}
        <section id="districts-served" style={{ marginBottom: "64px" }}>
          <h2
            id="districts-heading"
            style={{
              fontFamily: "var(--font-display, 'Oswald', sans-serif)",
              fontSize: "1.85rem",
              fontWeight: 700,
              color: "var(--text-primary, #0f172a)",
              marginBottom: "18px",
            }}
          >
            Business Districts & Tech Corridors We Serve in {page.city}
          </h2>
          <p
            style={{
              color: "var(--text-muted, #475569)",
              marginBottom: "24px",
              fontSize: "1.05rem",
            }}
          >
            Our engineering teams deliver on-site workshops and remote
            production support across key commercial centers:
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            {page.businessDistricts.map((district, idx) => (
              <div
                key={district}
                id={`district-pill-${idx}`}
                style={{
                  padding: "10px 18px",
                  backgroundColor: "var(--bg-secondary, #f0f5ff)",
                  border: "1px solid rgba(37, 99, 235, 0.15)",
                  borderRadius: "8px",
                  fontSize: "0.95rem",
                  color: "#0f172a",
                  fontWeight: 500,
                }}
              >
                📍 {district}
              </div>
            ))}
          </div>
        </section>

        {/* Localized Challenges & AI Solutions */}
        <section id="local-challenges" style={{ marginBottom: "64px" }}>
          <h2
            id="challenges-heading"
            style={{
              fontFamily: "var(--font-display, 'Oswald', sans-serif)",
              fontSize: "2rem",
              fontWeight: 700,
              color: "var(--text-primary, #0f172a)",
              marginBottom: "16px",
            }}
          >
            Solving High-Stakes Operational Bottlenecks in {page.city}
          </h2>
          <p
            style={{
              color: "var(--text-muted, #475569)",
              marginBottom: "32px",
              fontSize: "1.05rem",
            }}
          >
            Regional enterprises in {page.city} face unique competitive hurdles.
            Here is how our bespoke AI architectures solve them:
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
            }}
          >
            {page.localPainPoints.map((item, idx) => (
              <div
                key={item.challenge}
                id={`pain-point-card-${idx}`}
                style={{
                  backgroundColor: "var(--bg-secondary, #f0f5ff)",
                  border: "1px solid rgba(37, 99, 235, 0.12)",
                  borderRadius: "16px",
                  padding: "26px",
                  boxShadow: "0 4px 15px rgba(0, 0, 0, 0.02)",
                }}
              >
                <div
                  style={{
                    color: "#dc2626",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    marginBottom: "8px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Local Challenge
                </div>
                <h3
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    color: "#0f172a",
                    marginBottom: "14px",
                    lineHeight: 1.4,
                  }}
                >
                  {item.challenge}
                </h3>
                <div
                  style={{
                    color: "var(--accent-1, #2563eb)",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    marginBottom: "8px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Krishora AI Solution
                </div>
                <p
                  style={{
                    color: "#475569",
                    fontSize: "0.98rem",
                    lineHeight: 1.65,
                  }}
                >
                  {item.aiSolution}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Hyper-Local Case Study */}
        <section
          id="local-case-study"
          style={{
            backgroundColor: "var(--bg-secondary, #f0f5ff)",
            border: "1px solid rgba(37, 99, 235, 0.2)",
            borderRadius: "20px",
            padding: "36px",
            marginBottom: "64px",
            boxShadow: "0 10px 30px rgba(37, 99, 235, 0.04)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "var(--accent-1, #2563eb)",
              fontSize: "0.85rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: "12px",
            }}
          >
            Verified Regional Case Study • {page.city}
          </div>
          <h2
            id="case-study-heading"
            style={{
              fontFamily: "var(--font-display, 'Oswald', sans-serif)",
              fontSize: "1.85rem",
              fontWeight: 700,
              marginBottom: "12px",
              color: "var(--text-primary, #0f172a)",
            }}
          >
            {page.caseStudy.headline}
          </h2>
          <div
            style={{
              color: "var(--accent-1, #2563eb)",
              fontWeight: 600,
              fontSize: "0.95rem",
              marginBottom: "18px",
            }}
          >
            Client Sector: {page.caseStudy.clientType}
          </div>
          <p
            style={{
              color: "#334155",
              fontSize: "1.05rem",
              lineHeight: 1.7,
              marginBottom: "24px",
            }}
          >
            {page.caseStudy.summary}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
            }}
          >
            {page.caseStudy.metrics.map((metric, idx) => (
              <div
                key={metric}
                id={`metric-box-${idx}`}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid rgba(37, 99, 235, 0.2)",
                  borderRadius: "10px",
                  padding: "16px",
                  fontWeight: 600,
                  color: "#0f172a",
                  fontSize: "0.95rem",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.02)",
                }}
              >
                ✓ {metric}
              </div>
            ))}
          </div>
        </section>

        {/* Hyper-Local FAQs (With FAQPage Schema) */}
        <section id="local-faqs" style={{ marginBottom: "64px" }}>
          <h2
            id="faq-heading"
            style={{
              fontFamily: "var(--font-display, 'Oswald', sans-serif)",
              fontSize: "2rem",
              fontWeight: 700,
              color: "var(--text-primary, #0f172a)",
              marginBottom: "28px",
            }}
          >
            Frequently Asked Questions — {page.city}
          </h2>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "18px" }}
          >
            {page.faqs.map((faq, idx) => (
              <div
                key={faq.question}
                id={`faq-item-${idx}`}
                style={{
                  backgroundColor: "var(--bg-secondary, #f0f5ff)",
                  border: "1px solid rgba(37, 99, 235, 0.12)",
                  borderRadius: "14px",
                  padding: "24px",
                  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.02)",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    color: "var(--accent-1, #2563eb)",
                    marginBottom: "12px",
                  }}
                >
                  {faq.question}
                </h3>
                <p
                  style={{
                    color: "#334155",
                    lineHeight: 1.7,
                    fontSize: "1rem",
                  }}
                >
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Topical Cross-Linking (Clustering) */}
        <section
          id="cross-links"
          style={{
            borderTop: "1px solid rgba(37, 99, 235, 0.15)",
            paddingTop: "48px",
            marginBottom: "48px",
          }}
        >
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "var(--text-primary, #0f172a)",
              marginBottom: "20px",
              fontFamily: "var(--font-display, 'Oswald', sans-serif)",
            }}
          >
            Explore Other Commercial Hubs & Technical Insights
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
              marginBottom: "36px",
            }}
          >
            <div>
              <div
                style={{
                  fontWeight: 700,
                  color: "var(--accent-1, #2563eb)",
                  marginBottom: "12px",
                  fontSize: "0.95rem",
                  textTransform: "uppercase",
                }}
              >
                Regional Hubs
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {allLocations.map((loc) => (
                  <li key={loc.slug} style={{ marginBottom: "10px" }}>
                    <Link
                      href={`/${loc.slug}`}
                      id={`link-location-${loc.slug}`}
                      style={{
                        color: "#334155",
                        textDecoration: "none",
                        fontSize: "0.95rem",
                        fontWeight: 500,
                      }}
                    >
                      &rarr; {loc.city} ({loc.serviceCategory})
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div
                style={{
                  fontWeight: 700,
                  color: "var(--accent-1, #2563eb)",
                  marginBottom: "12px",
                  fontSize: "0.95rem",
                  textTransform: "uppercase",
                }}
              >
                Engineering Blueprints & Case Studies
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {recentPosts.map((post) => (
                  <li key={post.slug} style={{ marginBottom: "10px" }}>
                    <Link
                      href={`/blog/${post.slug}`}
                      id={`link-blog-${post.slug}`}
                      style={{
                        color: "#334155",
                        textDecoration: "none",
                        fontSize: "0.95rem",
                        fontWeight: 500,
                      }}
                    >
                      &rarr; {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              padding: "40px 24px",
              backgroundColor: "var(--bg-secondary, #f0f5ff)",
              borderRadius: "18px",
              border: "1px solid rgba(37, 99, 235, 0.2)",
              boxShadow: "0 8px 25px rgba(37, 99, 235, 0.05)",
            }}
          >
            <h2
              style={{
                fontSize: "1.8rem",
                fontWeight: 700,
                color: "#0f172a",
                marginBottom: "12px",
                fontFamily: "var(--font-display, 'Oswald', sans-serif)",
              }}
            >
              Ready to Deploy Production AI in {page.city}?
            </h2>
            <p
              style={{
                color: "#475569",
                maxWidth: "600px",
                margin: "0 auto 24px auto",
                fontSize: "1.05rem",
              }}
            >
              Schedule an architecture audit with our founding engineering team.
              We assess technical feasibility, calculate ROI, and blueprint your
              system.
            </p>
            <Link
              href="/#contact"
              id="location-footer-cta-btn"
              style={{
                display: "inline-block",
                padding: "14px 34px",
                backgroundColor: "var(--accent-1, #2563eb)",
                color: "#ffffff",
                fontWeight: 600,
                borderRadius: "50px",
                textDecoration: "none",
                boxShadow: "0 4px 15px rgba(37, 99, 235, 0.3)",
              }}
            >
              Schedule Technical Audit
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
