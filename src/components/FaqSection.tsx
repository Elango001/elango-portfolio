import React from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "What does Elangovan S work on?",
    answer:
      "He builds scalable FastAPI and Flask REST APIs, stateful LangGraph multi-agent orchestration pipelines, and production PyTorch machine learning systems focused on reliability and explainability.",
  },
  {
    question: "What is his tech stack?",
    answer:
      "His stack spans Python, Java, SQL, TypeScript, and JavaScript; FastAPI and Flask; PyTorch, LangGraph, LangChain, TensorFlow, Scikit-learn, and HuggingFace; React, Three.js, and Tailwind CSS; alongside MySQL and MongoDB.",
  },
  {
    question: "What projects has he built?",
    answer:
      "He built a Multi-Agent Data Analysis System using LangGraph and FastAPI, an Explainable Polar Coordinate Classifier achieving 91% CIFAR-10 accuracy with radial OOD detection, and a 25 FPS Human Motion to VRM Avatar Animation pipeline using MediaPipe, Kalidokit, and Three.js.",
  },
  {
    question: "Is he open to internships or full-time roles?",
    answer:
      "Yes. Currently pursuing a B.Tech in Artificial Intelligence and Data Science at Sona College of Technology (graduating in 2027), with internships at Infosys Springboard and Platfware, he is open to AI/ML and backend engineering roles.",
  },
  {
    question: "How can I contact him?",
    answer:
      "You can reach him directly at elangos195@gmail.com or review his repositories at github.com/Elango001.",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative py-14 sm:py-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-mono text-neutral-600 dark:text-[#00FFC2] mb-3">
            <span>/</span>
            <span className="font-semibold">Quick Answers</span>
          </div>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-neutral-900 dark:text-white tracking-tight"
          >
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-base sm:text-lg mt-3 max-w-2xl leading-relaxed font-normal">
            Concise facts about engineering focus, stack, projects, availability, and contact.
          </p>
        </div>

        {/* FAQ Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqItems.map((item, idx) => (
            <div
              key={item.question}
              className={`macos-window rounded-3xl p-7 sm:p-8 space-y-3 ${
                idx === faqItems.length - 1 ? "md:col-span-2" : ""
              }`}
            >
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white tracking-tight">
                {item.question}
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
