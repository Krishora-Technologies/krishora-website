import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Krishora Technologies | AI Automation & LLM Studio",
  description:
    "Deploy custom LLM systems, AI agents, and RAG pipelines. Krishora Technologies builds production AI automation to scale your business workflows seamlessly.",
  keywords: [
    "AI automation studio",
    "LLM development agency Mumbai",
    "Custom AI agents",
    "Enterprise AI solutions",
    "RAG development",
    "AI workflow automation",
    "Smart business applications",
    "AI consulting India",
    "Generative AI development",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Krishora Technologies | AI Automation & LLM Studio",
    description:
      "Deploy custom LLM systems, AI agents, and RAG pipelines. Production AI solutions engineered for scale.",
    url: SITE_URL,
    siteName: "Krishora Technologies",
    images: [{ url: "/og-image.jpg" }],
    type: "website",
  },
};

export default function Home() {
  return <HomeClient />;
}
