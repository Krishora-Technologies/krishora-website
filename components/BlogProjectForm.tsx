"use client";
import { useState } from "react";

const SOFTWARE_CATEGORIES = [
  "Custom CRM Software",
  "Accounting / Billing / Tally Software",
  "Private AI Chat (Own Your Data)",
  "Custom Mobile App",
  "Custom Enterprise Software",
  "Software QA & Testing",
  "Other",
] as const;

export function inferCategoryFromSlug(slug: string): string {
  const s = slug.toLowerCase();
  if (s.includes("crm")) return "Custom CRM Software";
  if (
    s.includes("accounting") ||
    s.includes("billing") ||
    s.includes("tally")
  ) {
    return "Accounting / Billing / Tally Software";
  }
  if (
    s.includes("ai-chat") ||
    s.includes("llm") ||
    s.includes("agentic") ||
    s.includes("ai-app") ||
    s.includes("ai-business-automation")
  ) {
    return "Private AI Chat (Own Your Data)";
  }
  if (s.includes("mobile-app") || s.includes("flutter")) {
    return "Custom Mobile App";
  }
  if (s.includes("testing")) return "Software QA & Testing";
  return "Custom Enterprise Software";
}

interface BlogProjectFormProps {
  slug: string;
  articleTitle: string;
}

export default function BlogProjectForm({
  slug,
  articleTitle,
}: BlogProjectFormProps) {
  const defaultCategory = inferCategoryFromSlug(slug);
  const [selectedCategory, setSelectedCategory] = useState(defaultCategory);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    contact: "",
    requirement: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        contact: `${formData.countryCode} ${formData.contact}`,
        requirement: `[Blog Inquiry: ${selectedCategory}] (From: ${articleTitle})\n\n${formData.requirement}`,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to send inquiry");

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        countryCode: "+91",
        contact: "",
        requirement: "",
      });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const whatsappText = encodeURIComponent(
    `Hi Krishora Technologies, I just read "${articleTitle}" and want to build ${selectedCategory} for my business.`,
  );

  return (
    <div
      id="blog-interactive-form-card"
      style={{
        padding: "clamp(24px, 4vw, 40px)",
        backgroundColor: "var(--bg-secondary, #f0f5ff)",
        borderRadius: "20px",
        border: "1px solid rgba(37, 99, 235, 0.18)",
        boxShadow: "0 10px 30px rgba(37, 99, 235, 0.06)",
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .kr-blog-form-grid {
              display: grid;
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 16px;
            }
            @media (max-width: 640px) {
              .kr-blog-form-grid {
                grid-template-columns: 1fr;
              }
            }
            .kr-blog-input {
              width: 100%;
              padding: 12px 14px;
              border-radius: 10px;
              border: 1px solid rgba(37, 99, 235, 0.22);
              background: #ffffff;
              color: #0f172a;
              font-size: 0.95rem;
              font-family: var(--font-body, 'Space Grotesk', sans-serif);
              outline: none;
              transition: border-color 0.2s ease, box-shadow 0.2s ease;
              box-sizing: border-box;
            }
            .kr-blog-input:focus {
              border-color: var(--accent-1, #2563eb);
              box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);
            }
            .kr-blog-pill {
              padding: 7px 14px;
              border-radius: 9999px;
              font-size: 0.85rem;
              font-weight: 600;
              cursor: pointer;
              border: 1px solid rgba(37, 99, 235, 0.2);
              background: #ffffff;
              color: #334155;
              transition: all 0.18s ease;
            }
            .kr-blog-pill.active {
              background: var(--accent-1, #2563eb);
              color: #ffffff;
              border-color: var(--accent-1, #2563eb);
              box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
            }
          `,
        }}
      />

      <div style={{ textAlign: "center", marginBottom: "28px" }}>
        <span
          style={{
            display: "inline-block",
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--accent-1, #2563eb)",
            marginBottom: "8px",
          }}
        >
          Custom-Built For Your Business
        </span>
        <h3
          style={{
            fontSize: "clamp(1.45rem, 3vw, 1.9rem)",
            color: "#0f172a",
            marginBottom: "10px",
            fontWeight: 700,
            fontFamily: "var(--font-display, 'Oswald', sans-serif)",
          }}
        >
          Stop Adjusting to Premade Software — Build Yours
        </h3>
        <p
          style={{
            color: "#475569",
            fontSize: "0.98rem",
            maxWidth: "620px",
            margin: "0 auto",
            lineHeight: 1.6,
          }}
        >
          Tell us what slows your team down. Krishora Technologies engineers
          custom software, CRMs, billing systems, and private AI tools tailored
          specifically to your workflow.
        </p>
      </div>

      {status === "success" ? (
        <div
          id="blog-form-success"
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid rgba(34, 197, 94, 0.35)",
            borderRadius: "14px",
            padding: "28px 24px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: "1.25rem",
              fontWeight: 700,
              color: "#0f172a",
              marginBottom: "8px",
            }}
          >
            Inquiry Received — We&apos;ll Reach Out Shortly!
          </div>
          <p
            style={{
              color: "#475569",
              fontSize: "0.95rem",
              marginBottom: "18px",
            }}
          >
            Our engineering team has received your requirements for{" "}
            <strong>{selectedCategory}</strong>. Need an immediate response?
          </p>
          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href={`https://wa.me/917977757177?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 24px",
                backgroundColor: "#25D366",
                color: "#ffffff",
                fontWeight: 600,
                borderRadius: "9999px",
                textDecoration: "none",
              }}
            >
              Chat on WhatsApp Now
            </a>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              style={{
                padding: "12px 22px",
                backgroundColor: "transparent",
                color: "var(--accent-1, #2563eb)",
                fontWeight: 600,
                border: "1px solid rgba(37, 99, 235, 0.3)",
                borderRadius: "9999px",
                cursor: "pointer",
              }}
            >
              Send Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} id="blog-project-inquiry-form">
          <div style={{ marginBottom: "20px" }}>
            <div
              style={{
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#0f172a",
                marginBottom: "10px",
              }}
            >
              What do you want Krishora to build for you?
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {SOFTWARE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`kr-blog-pill ${selectedCategory === category ? "active" : ""}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="kr-blog-form-grid" style={{ marginBottom: "16px" }}>
            <div>
              <label
                htmlFor="blog-form-name"
                style={{
                  display: "block",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "#334155",
                  marginBottom: "6px",
                }}
              >
                Your Name *
              </label>
              <input
                id="blog-form-name"
                name="name"
                type="text"
                required
                placeholder="e.g. Rohan Sharma"
                value={formData.name}
                onChange={handleChange}
                className="kr-blog-input"
              />
            </div>

            <div>
              <label
                htmlFor="blog-form-email"
                style={{
                  display: "block",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "#334155",
                  marginBottom: "6px",
                }}
              >
                Work Email *
              </label>
              <input
                id="blog-form-email"
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
                className="kr-blog-input"
              />
            </div>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label
              htmlFor="blog-form-contact"
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#334155",
                marginBottom: "6px",
              }}
            >
              Phone / WhatsApp Number *
            </label>
            <div style={{ display: "flex", gap: "8px" }}>
              <select
                name="countryCode"
                aria-label="Country code"
                value={formData.countryCode}
                onChange={handleChange}
                className="kr-blog-input"
                style={{ width: "100px", flexShrink: 0 }}
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+971">+971</option>
                <option value="+65">+65</option>
              </select>
              <input
                id="blog-form-contact"
                name="contact"
                type="tel"
                required
                placeholder="98765 43210"
                value={formData.contact}
                onChange={handleChange}
                className="kr-blog-input"
              />
            </div>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              htmlFor="blog-form-requirement"
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#334155",
                marginBottom: "6px",
              }}
            >
              What complexity or manual work do you want to eliminate? *
            </label>
            <textarea
              id="blog-form-requirement"
              name="requirement"
              rows={3}
              required
              placeholder={`Describe your ideal ${selectedCategory.toLowerCase()} workflow, team size, or what premade software isn't solving...`}
              value={formData.requirement}
              onChange={handleChange}
              className="kr-blog-input"
              style={{ resize: "vertical" }}
            />
          </div>

          {status === "error" && (
            <p
              style={{
                color: "#dc2626",
                fontSize: "0.9rem",
                fontWeight: 600,
                marginBottom: "14px",
                textAlign: "center",
              }}
            >
              Could not submit right now. Please try again or message us
              directly on WhatsApp (+91 79777 57177).
            </p>
          )}

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <button
              type="submit"
              id="blog-form-submit-btn"
              disabled={status === "loading"}
              style={{
                padding: "14px 32px",
                backgroundColor: "var(--accent-1, #2563eb)",
                color: "#ffffff",
                fontWeight: 600,
                fontSize: "0.98rem",
                borderRadius: "50px",
                border: "none",
                cursor: status === "loading" ? "not-allowed" : "pointer",
                opacity: status === "loading" ? 0.7 : 1,
                boxShadow: "0 4px 15px rgba(37, 99, 235, 0.3)",
                transition: "all 0.2s ease",
              }}
            >
              {status === "loading"
                ? "Sending..."
                : "Get Custom Software Proposal →"}
            </button>

            <a
              href={`https://wa.me/917977757177?text=${whatsappText}`}
              id="blog-form-whatsapp-link"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "13px 24px",
                backgroundColor: "#ffffff",
                color: "#0f172a",
                fontWeight: 600,
                fontSize: "0.95rem",
                borderRadius: "50px",
                border: "1px solid rgba(37, 211, 102, 0.55)",
                textDecoration: "none",
                transition: "all 0.2s ease",
              }}
            >
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: "#25D366",
                  display: "inline-block",
                }}
              />
              Chat on WhatsApp (+91 79777 57177)
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
