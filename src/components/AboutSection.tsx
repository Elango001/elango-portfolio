import React from "react";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative pt-12 pb-2 sm:pt-14 sm:pb-4"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="macos-window rounded-3xl p-7 sm:p-9">
          <h2
            id="about-heading"
            className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-[#00FFC2] font-semibold mb-3"
          >
            About
          </h2>
          <p className="text-sm sm:text-base text-neutral-800 dark:text-neutral-200 leading-relaxed max-w-4xl">
            Elangovan S is an AI and backend engineer from Salem, Tamil Nadu,
            India. He is pursuing a B.Tech in Artificial Intelligence and Data
            Science at Sona College of Technology, graduating in 2027. He has
            interned as a Machine Learning Engineer at Infosys Springboard and
            as a Backend Developer at Platfware, and is open to AI/ML and
            backend engineering roles.
          </p>
        </div>
      </div>
    </section>
  );
}
