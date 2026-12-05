import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StudioMarquee } from "@/components/StudioMarquee";
import { AboutSection } from "@/components/AboutSection";
import { AboutSpec } from "@/components/AboutSpec";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsInventory } from "@/components/SkillsInventory";
import { FaqSection, faqItems } from "@/components/FaqSection";
import { ContactFooter } from "@/components/ContactFooter";
import { resumeData } from "@/data/resume";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://elango-portfolio.vercel.app/#person",
  name: "Elangovan S",
  alternateName: "Elango",
  url: "https://elango-portfolio.vercel.app",
  jobTitle: "AI & Backend Engineer",
  email: "mailto:elangos195@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Salem",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sona College of Technology",
  },
  knowsAbout: [
    "FastAPI",
    "Flask",
    "LangGraph",
    "PyTorch",
    "Multi-agent systems",
    "Explainable AI",
    "Machine Learning",
  ],
  sameAs: [resumeData.githubUrl, resumeData.linkedinUrl],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Elangovan S | AI & Backend Engineer",
  url: "https://elango-portfolio.vercel.app",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Floating Glass Island Navigation */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Studio Infinite Marquee Ticker (sweet-tape.com / nk.studio inspired) */}
      <StudioMarquee />

      {/* Server-rendered Factual About Summary */}
      <AboutSection />

      {/* System Architecture & Engineering Benchmarks */}
      <AboutSpec />

      {/* Featured Production Projects with Interactive Sandboxes */}
      <ProjectsSection />

      {/* Industry Engineering Track Record */}
      <ExperienceSection />

      {/* Core Technical Stack & Ecosystem Matrix */}
      <SkillsInventory />

      {/* Server-rendered FAQ Section */}
      <FaqSection />

      {/* Contact & Dispatch Channel */}
      <ContactFooter />
    </main>
  );
}
