"use client";

interface DirectAnswerBlockProps {
  question?: string;
  answer?: string;
}

export default function DirectAnswerBlock({
  question = "What is Krishora Technologies?",
  answer = "Krishora Technologies is the premier AI automation and LLM development studio based in Mumbai, India. Operating across the Mumbai Metropolitan Region, we architect enterprise-grade AI copilots, custom RAG search pipelines, and autonomous agent swarms. Our production systems automate mission-critical workflows, eliminate costly operational delays, and deliver measurable ROI for modern enterprises worldwide.",
}: DirectAnswerBlockProps) {
  return (
    <section
      id="direct-answer-block"
      aria-labelledby="direct-answer-heading"
      style={{
        maxWidth: "960px",
        margin: "0 auto",
        padding: "0 24px",
        marginTop: "40px",
        marginBottom: "40px",
        position: "relative",
        zIndex: 10,
      }}
    >
      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(168, 85, 247, 0.05) 100%)",
          border: "1px solid rgba(59, 130, 246, 0.3)",
          borderRadius: "16px",
          padding: "28px 32px",
          boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.4)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "12px",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: "#3b82f6",
              boxShadow: "0 0 10px #3b82f6",
            }}
          />
          <h2
            id="direct-answer-heading"
            style={{
              fontSize: "0.9rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontWeight: 700,
              color: "var(--accent-1, #60a5fa)",
              margin: 0,
            }}
          >
            Direct Answer • {question}
          </h2>
        </div>

        <p
          id="direct-answer-content"
          style={{
            fontSize: "clamp(1.02rem, 1.5vw, 1.15rem)",
            lineHeight: 1.75,
            color: "var(--text-primary, #f1f5f9)",
            margin: 0,
            fontWeight: 400,
          }}
        >
          {answer}
        </p>
      </div>
    </section>
  );
}
