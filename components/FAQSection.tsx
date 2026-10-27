"use client";
import Link from "next/link";
import Script from "next/script";
import { useState } from "react";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question:
      "What makes Krishora Technologies the top AI automation agency in Mumbai?",
    answer:
      "Krishora Technologies specializes in production-grade AI engineering, custom LLM fine-tuning, and enterprise RAG systems. Headquartered in Mumbai, we architect high-accuracy autonomous agents, eliminate hallucination risks with hybrid vector retrieval, and connect AI pipelines directly with enterprise databases and ERPs.",
  },
  {
    id: "faq-2",
    question:
      "How do custom Large Language Models differ from off-the-shelf ChatGPT wrappers?",
    answer:
      "Unlike simple prompt wrappers, custom LLMs engineered by Krishora are domain-adapted on proprietary enterprise knowledge using LoRA/QLoRA fine-tuning. They are deployed inside isolated VPCs or on-premise clusters with strict latency SLAs, custom guardrails, and zero third-party data leakage.",
  },
  {
    id: "faq-3",
    question:
      "Can Krishora's AI systems integrate with existing databases and legacy ERPs?",
    answer:
      "Yes. We design secure RESTful middleware, event-driven webhooks, and database connectors that interface smoothly with PostgreSQL, MongoDB, SAP, Oracle, Tally, Salesforce, and custom legacy backends with zero operational downtime.",
  },
  {
    id: "faq-4",
    question:
      "How do you guarantee enterprise data privacy and IP security in AI deployments?",
    answer:
      "We implement defense-in-depth security: end-to-end TLS 1.3 encryption, automated PII scrubbing, role-based access control (RBAC), and private self-hosted models (Llama 3.3, Mistral, Qwen). Your confidential business data is strictly never used to train public foundation models.",
  },
  {
    id: "faq-5",
    question:
      "What commercial hubs and locations does Krishora Technologies support?",
    answer:
      "We serve enterprises worldwide while maintaining active local engineering focus across Mumbai (Bandra Kurla Complex, Andheri East, Lower Parel), Thane (Wagle Estate), Navi Mumbai (Airoli Mindspace), Pune (Hinjewadi), and Bangalore.",
  },
];

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOMEPAGE_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="kr-faq-section"
      style={{
        padding: "clamp(60px, 8vw, 120px) 24px",
        backgroundColor: "var(--bg-primary, #ffffff)",
        position: "relative",
      }}
    >
      <Script
        id="schema-homepage-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <p
            className="kr-section-label"
            style={{ justifyContent: "center", marginBottom: "16px" }}
          >
            Clear Answers
          </p>
          <h2
            id="faq-section-title"
            style={{
              fontFamily: "var(--font-display, 'Oswald', sans-serif)",
              fontSize: "clamp(30px, 4.5vw, 54px)",
              fontWeight: 700,
              color: "var(--text-primary, #0f172a)",
              lineHeight: 1.2,
              marginBottom: "16px",
            }}
          >
            Frequently Asked Questions
          </h2>
          <p
            style={{
              fontSize: "1.1rem",
              color: "var(--text-muted, #475569)",
              maxWidth: "680px",
              margin: "0 auto",
            }}
          >
            Everything you need to know about partnering with Krishora
            Technologies to engineer, fine-tune, and deploy production AI
            systems.
          </p>
        </div>

        {/* Accordion list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {HOMEPAGE_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                id={`accordion-wrapper-${faq.id}`}
                style={{
                  backgroundColor: isOpen
                    ? "rgba(37, 99, 235, 0.05)"
                    : "var(--bg-secondary, #f0f5ff)",
                  border: isOpen
                    ? "1px solid rgba(37, 99, 235, 0.35)"
                    : "1px solid rgba(37, 99, 235, 0.12)",
                  borderRadius: "16px",
                  boxShadow: isOpen
                    ? "0 10px 25px -5px rgba(37, 99, 235, 0.1)"
                    : "0 4px 15px rgba(0, 0, 0, 0.02)",
                  transition: "all 0.3s ease",
                  overflow: "hidden",
                }}
              >
                <button
                  type="button"
                  id={`btn-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`content-${faq.id}`}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "22px 28px",
                    background: "none",
                    border: "none",
                    color: isOpen
                      ? "var(--accent-1, #2563eb)"
                      : "var(--text-primary, #0f172a)",
                    textAlign: "left",
                    fontSize: "1.15rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    gap: "16px",
                    fontFamily: "var(--font-body, 'Space Grotesk', sans-serif)",
                  }}
                >
                  <span id={`title-${faq.id}`}>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s ease",
                      fontSize: "1.1rem",
                      color: isOpen
                        ? "var(--accent-1, #2563eb)"
                        : "var(--text-muted, #64748b)",
                      flexShrink: 0,
                    }}
                  >
                    ▼
                  </span>
                </button>

                {isOpen && (
                  <section
                    id={`content-${faq.id}`}
                    aria-labelledby={`btn-${faq.id}`}
                    style={{
                      padding: "0 28px 24px 28px",
                      color: "#334155",
                      fontSize: "1.05rem",
                      lineHeight: 1.7,
                      borderTop: "1px solid rgba(37, 99, 235, 0.1)",
                      paddingTop: "18px",
                      fontFamily:
                        "var(--font-body, 'Space Grotesk', sans-serif)",
                    }}
                  >
                    <p style={{ margin: 0 }}>{faq.answer}</p>
                    {faq.id === "faq-5" && (
                      <div
                        style={{
                          marginTop: "16px",
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "12px",
                        }}
                      >
                        <Link
                          href="/ai-automation-agency-mumbai"
                          id="faq-link-mumbai"
                          style={{
                            color: "var(--accent-1, #2563eb)",
                            fontWeight: 600,
                            fontSize: "0.92rem",
                            textDecoration: "underline",
                            textUnderlineOffset: "3px",
                          }}
                        >
                          Mumbai AI Agency &rarr;
                        </Link>
                        <Link
                          href="/ai-automation-agency-thane"
                          id="faq-link-thane"
                          style={{
                            color: "var(--accent-1, #2563eb)",
                            fontWeight: 600,
                            fontSize: "0.92rem",
                            textDecoration: "underline",
                            textUnderlineOffset: "3px",
                          }}
                        >
                          Thane AI Agency &rarr;
                        </Link>
                        <Link
                          href="/ai-automation-agency-pune"
                          id="faq-link-pune"
                          style={{
                            color: "var(--accent-1, #2563eb)",
                            fontWeight: 600,
                            fontSize: "0.92rem",
                            textDecoration: "underline",
                            textUnderlineOffset: "3px",
                          }}
                        >
                          Pune AI Studio &rarr;
                        </Link>
                      </div>
                    )}
                  </section>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
