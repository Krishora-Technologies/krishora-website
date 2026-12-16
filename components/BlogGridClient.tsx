"use client";
import Link from "next/link";
import { useState } from "react";
import type { BlogPost } from "@/lib/blog";

interface BlogGridClientProps {
  posts: Omit<BlogPost, "content">[];
}

export default function BlogGridClient({ posts }: BlogGridClientProps) {
  const categories = [
    "All",
    ...Array.from(new Set(posts.map((p) => p.category))),
  ];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter articles by topic"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "36px",
        }}
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "9px 18px",
                borderRadius: "9999px",
                fontSize: "0.875rem",
                fontWeight: 600,
                cursor: "pointer",
                border: isActive
                  ? "1px solid var(--accent-1, #2563eb)"
                  : "1px solid rgba(37, 99, 235, 0.2)",
                backgroundColor: isActive
                  ? "var(--accent-1, #2563eb)"
                  : "var(--bg-secondary, #f0f5ff)",
                color: isActive ? "#ffffff" : "#334155",
                transition: "all 0.2s ease",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: "28px",
        }}
      >
        {filteredPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            id={`blog-card-${post.slug}`}
            className="blog-card"
            style={{
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    color: "var(--accent-1, #2563eb)",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                  }}
                >
                  {post.category}
                </span>
                <span
                  style={{
                    color: "#64748b",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                  }}
                >
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-display, 'Oswald', sans-serif)",
                  fontSize: "1.4rem",
                  fontWeight: 700,
                  color: "var(--text-primary, #0f172a)",
                  marginBottom: "12px",
                  lineHeight: 1.3,
                }}
              >
                {post.title}
              </h2>
              <p
                style={{
                  color: "#475569",
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                  marginBottom: "24px",
                }}
              >
                {post.excerpt}
              </p>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "var(--accent-1, #2563eb)",
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
            >
              Read Article &rarr;
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
