import React, { Suspense } from "react";
import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { getProjectBySlug, resumeData } from "@/data/resume";
import { Navbar } from "@/components/Navbar";
import { ContactFooter } from "@/components/ContactFooter";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { ProjectLangGraphDemo } from "@/components/ProjectLangGraphDemo";
import { ProjectPolarDemo } from "@/components/ProjectPolarDemo";
import { ProjectVRMDemoLazy } from "@/components/ProjectVRMDemoLazy";

const SITE_URL = "https://elango-portfolio.vercel.app";

export function generateStaticParams() {
  return resumeData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata(
  {
    params,
  }: {
    params: Promise<{ slug: string }>;
  },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Elangovan S",
    };
  }

  const pageTitle = `${project.title} | Elangovan S`;
  const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;
  const parentImages = (await parent).openGraph?.images ?? [];

  return {
    title: pageTitle,
    description: project.seoDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: project.seoDescription,
      url: canonicalUrl,
      siteName: "Elangovan S",
      locale: "en_US",
      type: "article",
      authors: ["Elangovan S"],
      images: parentImages,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: project.seoDescription,
    },
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const projectUrl = `${SITE_URL}/projects/${project.slug}`;
  const otherProjects = resumeData.projects.filter(
    (item) => item.slug !== project.slug
  );

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.seoDescription,
    url: projectUrl,
    codeRepository: project.repoUrl,
    programmingLanguage: project.programmingLanguage,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: resumeData.name,
      url: SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 space-y-8 sm:space-y-10">
        {/* Breadcrumb Back Link */}
        <div>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-[#00FFC2] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>
        </div>

        {/* Hero Header + Live Sandbox (matches homepage project card sizing) */}
        <header className="macos-window rounded-3xl p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 text-[11px] font-mono font-semibold text-neutral-800 dark:text-[#00FFC2] border border-neutral-200 dark:border-neutral-800">
                  {project.category}
                </span>
                {project.metric && (
                  <span className="px-3 py-1 rounded-full bg-black/10 dark:bg-[#00FFC2]/15 text-neutral-900 dark:text-white text-[11px] font-mono font-bold border border-neutral-300 dark:border-[#00FFC2]/30">
                    {project.metric}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-neutral-900 dark:text-white tracking-tight leading-[1.02]">
                {project.title}
              </h1>

              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-black text-white dark:bg-[#00FFC2] dark:hover:bg-[#20E7B7] dark:text-neutral-950 font-bold text-xs uppercase tracking-wider shadow-sm transition-all transform hover:-translate-y-0.5"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                  {project.repoName}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              {project.slug === "data-analyst-agent" && <ProjectLangGraphDemo />}
              {project.slug === "polar-embedding-classifier" && <ProjectPolarDemo />}
              {project.slug === "vrm-avatar-animation" && <ProjectVRMDemoLazy />}
            </div>
          </div>
        </header>

        {/* Problem & Approach */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <section className="macos-window rounded-3xl p-7 sm:p-9 space-y-3 h-full">
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight">
              Problem
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {project.caseStudy.problem}
            </p>
          </section>

          <section className="macos-window rounded-3xl p-7 sm:p-9 space-y-3 h-full">
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight">
              Approach
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {project.caseStudy.approach}
            </p>
          </section>
        </div>

        {/* Architecture */}
        <section className="macos-window rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-4">
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight">
              Architecture
            </h2>
            <Layers className="w-6 h-6 text-neutral-700 dark:text-[#00FFC2] shrink-0" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.caseStudy.architecture.map((item) => (
              <div
                key={item.stage}
                className="p-5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-neutral-200/80 dark:border-neutral-800 space-y-2"
              >
                <h3 className="font-semibold text-sm text-neutral-900 dark:text-[#00FFC2] tracking-tight">
                  {item.stage}
                </h3>
                <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="macos-window rounded-3xl p-7 sm:p-10 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight">
            Tech Stack
          </h2>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 rounded-full bg-black/5 dark:bg-white/5 border border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm font-mono font-semibold text-neutral-900 dark:text-neutral-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Results */}
        <section className="macos-window rounded-3xl p-7 sm:p-10 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight">
              Results
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
              {project.caseStudy.results.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {project.caseStudy.results.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-4 rounded-2xl bg-black/[0.03] dark:bg-[#0A0A0A] border border-neutral-200 dark:border-neutral-800 space-y-1"
              >
                <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {metric.label}
                </div>
                <div className="text-lg sm:text-xl font-black text-neutral-900 dark:text-[#00FFC2] tracking-tight">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>

          <ul className="space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300">
            {project.caseStudy.results.outcomes.map((outcome, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#00634B] dark:text-[#00FFC2] shrink-0 mt-0.5" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              Source Code:{" "}
              <span className="text-neutral-900 dark:text-neutral-200">
                {project.repoUrl}
              </span>
            </div>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-black text-white dark:bg-[#00FFC2] dark:hover:bg-[#20E7B7] dark:text-neutral-950 font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Explore on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* Other Projects Navigation */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 font-bold">
            Other Engineering Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/projects/${other.slug}`}
                className="macos-window rounded-3xl p-6 sm:p-7 flex items-center justify-between gap-4 group hover:border-neutral-400 dark:hover:border-[#00FFC2]/40 transition-all"
              >
                <div className="space-y-1">
                  <div className="text-[11px] font-mono text-neutral-500 dark:text-[#00FFC2]">
                    {other.category}
                  </div>
                  <div className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white group-hover:text-[#00634B] dark:group-hover:text-[#00FFC2] transition-colors">
                    {other.title}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-500 dark:text-[#00FFC2] shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function ProjectShellFallback() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 space-y-8 sm:space-y-10 animate-pulse">
      <div className="h-4 w-32 rounded bg-black/10 dark:bg-white/10" />
      <div className="macos-window rounded-3xl p-7 sm:p-10 space-y-5">
        <div className="h-6 w-40 rounded-full bg-black/10 dark:bg-white/10" />
        <div className="h-12 w-3/4 rounded-xl bg-black/10 dark:bg-white/10" />
        <div className="h-20 w-full rounded-xl bg-black/5 dark:bg-white/5" />
      </div>
    </div>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="relative min-h-screen overflow-x-hidden transition-colors duration-300">
      <Navbar />

      <div className="relative pt-28 pb-6 sm:pt-36 sm:pb-8">
        <div className="absolute inset-0 bg-dev-grid pointer-events-none opacity-40 dark:opacity-30" />
        <Suspense fallback={<ProjectShellFallback />}>
          <ProjectDetailContent params={params} />
        </Suspense>
      </div>

      <ContactFooter />
    </main>
  );
}
