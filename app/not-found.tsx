import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--bg-primary, #ffffff)",
        color: "var(--text-primary, #0f172a)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px 80px",
      }}
    >
      <div
        style={{
          maxWidth: "680px",
          width: "100%",
          textAlign: "center",
          backgroundColor: "var(--bg-secondary, #f0f5ff)",
          border: "1px solid rgba(37, 99, 235, 0.14)",
          borderRadius: "24px",
          padding: "clamp(32px, 5vw, 56px)",
          boxShadow: "0 12px 35px rgba(37, 99, 235, 0.06)",
        }}
      >
        <p
          style={{
            fontSize: "0.85rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--accent-1, #2563eb)",
            marginBottom: "10px",
          }}
        >
          404 — Page Not Found
        </p>
        <h1
          style={{
            fontFamily: "var(--font-display, 'Oswald', sans-serif)",
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 700,
            color: "#0f172a",
            marginBottom: "16px",
            lineHeight: 1.15,
          }}
        >
          This Page Could Not Be Found
        </h1>
        <p
          style={{
            color: "#475569",
            fontSize: "1.05rem",
            lineHeight: 1.65,
            marginBottom: "32px",
          }}
        >
          The page you&apos;re looking for may have moved or been updated.
          Explore our AI automation engineering services, regional hubs, or
          technical blog below.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <Link
            href="/"
            style={{
              padding: "13px 28px",
              backgroundColor: "var(--accent-1, #2563eb)",
              color: "#ffffff",
              fontWeight: 600,
              borderRadius: "50px",
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(37, 99, 235, 0.25)",
            }}
          >
            Back to Home
          </Link>
          <Link
            href="/blog"
            style={{
              padding: "13px 26px",
              backgroundColor: "#ffffff",
              color: "#0f172a",
              fontWeight: 600,
              borderRadius: "50px",
              border: "1px solid rgba(37, 99, 235, 0.22)",
              textDecoration: "none",
            }}
          >
            Read Our Blog
          </Link>
          <Link
            href="/#contact"
            style={{
              padding: "13px 26px",
              backgroundColor: "#ffffff",
              color: "var(--accent-1, #2563eb)",
              fontWeight: 600,
              borderRadius: "50px",
              border: "1px solid rgba(37, 99, 235, 0.22)",
              textDecoration: "none",
            }}
          >
            Start a Project
          </Link>
        </div>
      </div>
    </main>
  );
}
