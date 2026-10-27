import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { getAllPosts } from "@/lib/blog";
import "../../styles/pages/landing.css";
import { getCanonicalUrl, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI & Software Engineering Insights | Krishora",
  description:
    "Expert insights, technical blueprints, and actionable guides on enterprise AI automation, custom LLM fine-tuning, and modern software architecture.",
  alternates: {
    canonical: getCanonicalUrl("/blog"),
  },
  openGraph: {
    title: "AI & Software Engineering Insights | Krishora",
    description:
      "Expert insights, technical blueprints, and actionable guides on enterprise AI automation, custom LLM fine-tuning, and modern software architecture.",
    url: getCanonicalUrl("/blog"),
    type: "website",
    images: [{ url: "/og-image.jpg" }],
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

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
        name: "Blog",
        item: getCanonicalUrl("/blog"),
      },
    ],
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--bg-primary, #ffffff)",
        paddingTop: "120px",
        paddingBottom: "80px",
        color: "var(--text-primary, #0f172a)",
      }}
    >
      <Script
        id="schema-breadcrumb-blog"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        {/* Visual Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          id="blog-breadcrumb-nav"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.875rem",
            color: "var(--text-muted, #64748b)",
            marginBottom: "28px",
          }}
        >
          <Link
            href="/"
            id="blog-breadcrumb-home"
            style={{
              color: "var(--accent-1, #2563eb)",
              textDecoration: "none",
            }}
          >
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span
            style={{ color: "var(--text-primary, #0f172a)", fontWeight: 600 }}
          >
            Blog
          </span>
        </nav>

        <style
          dangerouslySetInnerHTML={{
            __html: `
          .blog-card {
            background: var(--bg-secondary, #f0f5ff);
            border: 1px solid rgba(37, 99, 235, 0.12);
            border-radius: 20px;
            padding: 30px 28px;
            height: 100%;
            display: flex;
            flex-direction: column;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            cursor: pointer;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
          }
          .blog-card:hover {
            transform: translateY(-4px);
            background: #ffffff;
            border-color: var(--accent-1, #2563eb);
            box-shadow: 0 14px 35px rgba(37, 99, 235, 0.12);
          }
        `,
          }}
        />
        <h1
          id="blog-main-h1"
          style={{
            fontFamily: "var(--font-display, 'Oswald', sans-serif)",
            fontSize: "clamp(34px, 5.5vw, 64px)",
            fontWeight: 700,
            marginBottom: "20px",
            color: "var(--text-primary, #0f172a)",
          }}
        >
          AI & Software Engineering Insights
        </h1>
        <p
          style={{
            fontSize: "1.2rem",
            color: "var(--text-muted, #475569)",
            marginBottom: "48px",
            maxWidth: "800px",
            lineHeight: 1.6,
          }}
        >
          Discover the latest trends in Artificial Intelligence, business
          automation, and custom software development.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "28px",
          }}
        >
          {posts.map((post) => (
            <Link
              href={`/blog/${post.slug}`}
              key={post.slug}
              style={{ textDecoration: "none" }}
            >
              <div className="blog-card">
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--accent-1, #2563eb)",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    marginBottom: "14px",
                  }}
                >
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
                <h2
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: 700,
                    color: "var(--text-primary, #0f172a)",
                    marginBottom: "14px",
                    lineHeight: 1.3,
                    fontFamily: "var(--font-display, 'Oswald', sans-serif)",
                  }}
                >
                  {post.title}
                </h2>
                <p
                  style={{
                    color: "var(--text-muted, #475569)",
                    lineHeight: 1.65,
                    fontSize: "0.98rem",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    flexGrow: 1,
                  }}
                >
                  {post.excerpt}
                </p>
                <div
                  style={{
                    marginTop: "20px",
                    display: "flex",
                    alignItems: "center",
                    fontSize: "0.92rem",
                    color: "var(--accent-1, #2563eb)",
                    fontWeight: 600,
                    gap: "6px",
                  }}
                >
                  Read Article &rarr;
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
