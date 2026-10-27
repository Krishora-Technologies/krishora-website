"use client";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import AboutSection from "@/components/AboutSection";
import BannerSection from "@/components/BannerSection";
import ContactSection from "@/components/ContactSection";
import DirectAnswerBlock from "@/components/DirectAnswerBlock";
import FAQSection from "@/components/FAQSection";
import HeroSection from "@/components/HeroSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";
import TechStackMarquee from "@/components/TechStackMarquee";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function HomeClient() {
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        // Wait a small tick for GSAP to set up the DOM heights
        setTimeout(() => {
          gsap.to(window, {
            scrollTo: { y: target, autoKill: false },
            duration: 1.5,
            ease: "power3.out",
          });
        }, 100);
      }
    }
  }, []);

  return (
    <main id="main-content">
      <HeroSection />
      <BannerSection />
      <DirectAnswerBlock
        question="What is Krishora Technologies?"
        answer="Krishora Technologies is the premier AI automation and LLM development studio based in Mumbai, India. Operating across the Mumbai Metropolitan Region, we architect enterprise-grade AI copilots, custom RAG search pipelines, and autonomous agent swarms. Our production systems automate mission-critical workflows, eliminate costly operational delays, and deliver measurable ROI for modern enterprises worldwide."
      />
      <AboutSection />
      <TechStackMarquee />
      <ServicesSection />
      <ProcessSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}
