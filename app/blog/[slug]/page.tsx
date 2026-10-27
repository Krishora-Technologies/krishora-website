import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { type BlogPost, getAllPosts, getPostBySlug } from "@/lib/blog";
import { getAllLocationPages } from "@/lib/locations";
import "../../../styles/pages/landing.css";
import { BRAND, getCanonicalUrl, SITE_URL } from "@/lib/site";

// Generate static params for all known posts at build time
export function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  try {
    const post = getPostBySlug(resolvedParams.slug);
    const postUrl = getCanonicalUrl(`/blog/${resolvedParams.slug}`);

    // Ensure title is high-CTR and under 60 characters
    let cleanTitle = post.title;
    if (cleanTitle.length > 55) {
      cleanTitle = `${cleanTitle.slice(0, 52).trim()}...`;
    }

    // Ensure description is 140-155 characters
    let cleanDesc = post.excerpt;
    if (cleanDesc.length < 140) {
      cleanDesc = `${cleanDesc} Read actionable insights and technical blueprints from Krishora Technologies.`;
    }
    if (cleanDesc.length > 155) {
      cleanDesc = `${cleanDesc.slice(0, 151).trim()}...`;
    }

    return {
      title: cleanTitle,
      description: cleanDesc,
      alternates: {
        canonical: postUrl,
      },
      openGraph: {
        title: cleanTitle,
        description: cleanDesc,
        url: postUrl,
        type: "article",
        publishedTime: post.date,
        authors: [post.author || "Krishora Technologies"],
        images: [
          {
            url: "/og-image.jpg",
            width: 1200,
            height: 630,
            alt: post.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: cleanTitle,
        description: cleanDesc,
        images: ["/og-image.jpg"],
      },
    };
  } catch (_e) {
    return {
      title: "Post Not Found",
    };
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  let post: BlogPost;
  try {
    post = getPostBySlug(resolvedParams.slug);
  } catch (_e) {
    notFound();
  }

  const postUrl = getCanonicalUrl(`/blog/${resolvedParams.slug}`);
  const allPosts = getAllPosts().filter((p) => p.slug !== resolvedParams.slug);
  const relatedPosts = allPosts.slice(0, 2);
  const locationPages = getAllLocationPages().slice(0, 4);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    author: {
      "@type": "Organization",
      name: post.author || BRAND.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: BRAND.name,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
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
        name: "Blog",
        item: getCanonicalUrl("/blog"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: postUrl,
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
        id={`article-schema-${resolvedParams.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Script
        id={`breadcrumb-schema-${resolvedParams.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article
        style={{ maxWidth: "860px", margin: "0 auto", padding: "0 24px" }}
      >
        {/* Visual Breadcrumb Navigation Trail */}
        <nav
          aria-label="Breadcrumb"
          id="post-breadcrumb-nav"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.875rem",
            color: "var(--text-muted, #64748b)",
            marginBottom: "32px",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/"
            id="post-breadcrumb-home"
            style={{
              color: "var(--accent-1, #2563eb)",
              textDecoration: "none",
            }}
          >
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/blog"
            id="post-breadcrumb-blog"
            style={{
              color: "var(--accent-1, #2563eb)",
              textDecoration: "none",
            }}
          >
            Blog
          </Link>
          <span aria-hidden="true">/</span>
          <span
            style={{
              color: "var(--text-primary, #0f172a)",
              fontWeight: 600,
              maxWidth: "380px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {post.title}
          </span>
        </nav>

        <header style={{ marginBottom: "48px", textAlign: "center" }}>
          <div
            style={{
              color: "var(--accent-1, #2563eb)",
              fontWeight: 600,
              fontSize: "0.875rem",
              marginBottom: "16px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </div>
          <h1
            id="post-main-h1"
            style={{
              fontFamily: "var(--font-display, 'Oswald', sans-serif)",
              fontSize: "clamp(34px, 5vw, 56px)",
              fontWeight: 700,
              color: "var(--text-primary, #0f172a)",
              marginBottom: "20px",
              lineHeight: 1.2,
            }}
          >
            {post.title}
          </h1>
          <div
            style={{
              color: "var(--text-muted, #64748b)",
              fontSize: "0.95rem",
              fontWeight: 500,
            }}
          >
            Published by {post.author} • Verified Engineering Team
          </div>
        </header>

        <div
          className="blog-content"
          style={{
            fontSize: "1.125rem",
            lineHeight: 1.85,
            color: "#334155",
          }}
        >
          <style
            dangerouslySetInnerHTML={{
              __html: `
            .blog-content h1, .blog-content h2, .blog-content h3 {
              font-family: var(--font-display, 'Oswald', sans-serif);
              margin-top: 2.2em;
              margin-bottom: 0.8em;
              line-height: 1.3;
              font-weight: 700;
            }
            .blog-content h2 { font-size: 1.85rem; color: var(--accent-1, #2563eb); }
            .blog-content h3 { font-size: 1.4rem; color: #0f172a; }
            .blog-content p { margin-bottom: 1.6em; color: #334155; }
            .blog-content a { color: var(--accent-1, #2563eb); text-decoration: underline; text-underline-offset: 4px; font-weight: 600; }
            .blog-content a:hover { color: var(--accent-2, #1d4ed8); }
            .blog-content ul { list-style-type: disc; padding-left: 2em; margin-bottom: 1.6em; color: #334155; }
            .blog-content ol { list-style-type: decimal; padding-left: 2em; margin-bottom: 1.6em; color: #334155; }
            .blog-content li { margin-bottom: 0.5em; }
            .blog-content strong { color: #0f172a; font-weight: 700; }
            .blog-content blockquote {
              border-left: 4px solid var(--accent-1, #2563eb);
              background: var(--bg-secondary, #f0f5ff);
              padding: 16px 20px;
              border-radius: 0 12px 12px 0;
              font-style: italic;
              color: #334155;
              margin: 2em 0;
            }
            .blog-content code {
              background: var(--bg-secondary, #f0f5ff);
              color: var(--accent-1, #2563eb);
              padding: 3px 8px;
              border-radius: 6px;
              font-size: 0.9em;
            }
          `,
            }}
          />
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Phase 2 Contextual Cross-Links & Hubs */}
        <section
          id="post-related-clusters"
          style={{
            marginTop: "64px",
            borderTop: "1px solid rgba(37, 99, 235, 0.15)",
            paddingTop: "48px",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display, 'Oswald', sans-serif)",
              fontSize: "1.6rem",
              fontWeight: 700,
              color: "var(--text-primary, #0f172a)",
              marginBottom: "24px",
            }}
          >
            Explore Related Insights & Regional AI Hubs
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
              marginBottom: "36px",
            }}
          >
            {/* Related Articles */}
            <div
              style={{
                backgroundColor: "var(--bg-secondary, #f0f5ff)",
                padding: "24px",
                borderRadius: "16px",
                border: "1px solid rgba(37, 99, 235, 0.12)",
                boxShadow: "0 4px 15px rgba(0, 0, 0, 0.02)",
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  color: "var(--accent-1, #2563eb)",
                  marginBottom: "14px",
                  fontSize: "0.92rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                Recommended Reading
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {relatedPosts.map((rPost) => (
                  <li key={rPost.slug} style={{ marginBottom: "12px" }}>
                    <Link
                      href={`/blog/${rPost.slug}`}
                      style={{
                        color: "var(--text-primary, #0f172a)",
                        textDecoration: "none",
                        fontSize: "0.95rem",
                        lineHeight: 1.45,
                        display: "block",
                        fontWeight: 500,
                      }}
                    >
                      &rarr; {rPost.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Regional Hubs */}
            <div
              style={{
                backgroundColor: "var(--bg-secondary, #f0f5ff)",
                padding: "24px",
                borderRadius: "16px",
                border: "1px solid rgba(37, 99, 235, 0.12)",
                boxShadow: "0 4px 15px rgba(0, 0, 0, 0.02)",
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  color: "var(--accent-1, #2563eb)",
                  marginBottom: "14px",
                  fontSize: "0.92rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                Regional Commercial Hubs
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {locationPages.map((loc) => (
                  <li key={loc.slug} style={{ marginBottom: "10px" }}>
                    <Link
                      href={`/${loc.slug}`}
                      style={{
                        color: "var(--text-primary, #0f172a)",
                        textDecoration: "none",
                        fontSize: "0.95rem",
                        fontWeight: 500,
                      }}
                    >
                      &rarr; {loc.city} AI Agency
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              padding: "36px 32px",
              backgroundColor: "var(--bg-secondary, #f0f5ff)",
              borderRadius: "18px",
              border: "1px solid rgba(37, 99, 235, 0.2)",
              boxShadow: "0 8px 25px rgba(37, 99, 235, 0.06)",
            }}
          >
            <h3
              style={{
                fontSize: "1.5rem",
                color: "#0f172a",
                marginBottom: "10px",
                fontWeight: 700,
                fontFamily: "var(--font-display, 'Oswald', sans-serif)",
              }}
            >
              Ready to Build Intelligent AI Systems?
            </h3>
            <p
              style={{
                color: "#475569",
                fontSize: "1.05rem",
                marginBottom: "22px",
                maxWidth: "600px",
                margin: "0 auto 22px auto",
              }}
            >
              Our engineering studio helps enterprises design custom LLMs, RAG
              pipelines, and automated workflows.
            </p>
            <Link
              href="/#contact"
              id="blog-post-contact-cta"
              style={{
                display: "inline-block",
                padding: "14px 32px",
                backgroundColor: "var(--accent-1, #2563eb)",
                color: "#ffffff",
                fontWeight: 600,
                borderRadius: "50px",
                textDecoration: "none",
                boxShadow: "0 4px 15px rgba(37, 99, 235, 0.3)",
                transition: "all 0.2s ease",
              }}
            >
              Discuss Your Project With Us &rarr;
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
