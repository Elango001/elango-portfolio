export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectCaseStudy {
  problem: string;
  approach: string;
  architecture: Array<{ stage: string; detail: string }>;
  results: {
    summary: string;
    metrics: ProjectMetric[];
    outcomes: string[];
  };
}

export interface ProjectItem {
  slug: string;
  title: string;
  repoName: string;
  repoUrl: string;
  category: "AI & Multi-Agent" | "Machine Learning" | "Real-Time Systems";
  description: string;
  seoDescription: string;
  stack: string[];
  programmingLanguage: string[];
  highlights: string[];
  metric?: string;
  caseStudy: ProjectCaseStudy;
}

export interface ResumeData {
  name: string;
  role: string;
  title: string;
  location: string;
  phone?: string;
  email: string;
  github: string;
  githubUrl: string;
  linkedinUrl: string;
  resumePdfUrl: string;
  summary: string;
  highlights: string[];
  technicalSkills: {
    languages: string[];
    backend: string[];
    mlAndAi: string[];
    frontend: string[];
    databases: string[];
    devopsAndTools: string[];
  };
  internships: Array<{
    role: string;
    company: string;
    period: string;
    summary: string;
    bullets: string[];
    metrics?: Array<{ label: string; value: string }>;
    technologies: string[];
  }>;
  projects: ProjectItem[];
  certifications: Array<{
    title: string;
    issuer: string;
    badge?: string;
    highlight?: boolean;
  }>;
}

export const resumeData: ResumeData = {
  name: "Elangovan S",
  role: "AI & Backend Engineer",
  title: "Building Scalable Backend Services, Autonomous Multi-Agent Systems & Deep Learning Architectures",
  location: "Salem, Tamil Nadu",
  email: "elangos195@gmail.com",
  github: "github.com/Elango001",
  githubUrl: "https://github.com/Elango001",
  linkedinUrl: "https://www.linkedin.com/in/LINKEDIN_URL_PLACEHOLDER",
  resumePdfUrl: "/Elangovan-S-Resume.pdf",
  summary:
    "AI & Backend Engineer with hands-on experience designing high-throughput REST APIs, multi-agent LLM orchestration loops, and production-ready machine learning pipelines. Experienced in FastAPI, Flask, PyTorch, LangGraph, and full-stack system architecture with a focus on reliability, performance, and explainability.",
  highlights: [
    "Architected multi-agent execution graphs with LangGraph, sandboxed code execution & multi-LLM routing.",
    "Engineered production ML regression pipelines achieving R² 0.98, MAE 0.63, and RMSE 0.99 with serialized deployment.",
    "Designed and hardened Flask & FastAPI REST APIs with dual MySQL and MongoDB data tiers.",
    "Built real-time 25 FPS skeletal landmark tracking and 3D WebGL kinematics pipelines.",
  ],
  technicalSkills: {
    languages: ["Python", "Java", "SQL", "TypeScript / JavaScript"],
    backend: ["FastAPI", "Flask", "REST APIs", "Microservices", "API Authentication", "CRUD Architecture"],
    mlAndAi: [
      "PyTorch",
      "LangGraph",
      "LangChain",
      "TensorFlow",
      "Scikit-learn",
      "HuggingFace",
      "Explainable AI (XAI)",
    ],
    frontend: ["React", "Three.js", "Vite", "Tailwind CSS"],
    databases: ["MySQL", "MongoDB", "Database Indexing", "Data Normalization"],
    devopsAndTools: ["Git", "GitHub", "Linux / Bash", "Pickle Pipeline Serialization", "RESTful Architecture"],
  },
  internships: [
    {
      role: "Machine Learning Engineer Intern",
      company: "Infosys Springboard",
      period: "Nov 2025 – Jan 2026",
      summary:
        "Engineered end-to-end regression pipelines on Algerian Forest Fire data for Fire Weather Index (FWI) prediction with production serialization.",
      bullets: [
        "Conducted comprehensive Exploratory Data Analysis (EDA) uncovering key predictive weather indices.",
        "Built Linear and Ridge Regression pipelines achieving R² of 0.98, MAE of 0.63, and RMSE of 0.99.",
        "Tuned Ridge regularization hyperparameter (alpha) via cross-validated RMSE curves to prevent overfitting.",
        "Serialized and exported complete deployment-ready preprocessing and inference pipelines using Pickle.",
      ],
      metrics: [
        { label: "R² Score", value: "0.98" },
        { label: "MAE", value: "0.63" },
        { label: "RMSE", value: "0.99" },
      ],
      technologies: ["Python", "Scikit-learn", "Ridge Regression", "Feature Engineering", "Pickle", "EDA"],
    },
    {
      role: "Backend Development Intern",
      company: "Platfware",
      period: "Oct 2024 – Jan 2025",
      summary:
        "Architected and deployed secure Flask REST APIs for authentication and CRUD workflows with MySQL and MongoDB.",
      bullets: [
        "Engineered secure token-based authentication and role-based access control (RBAC) REST endpoints.",
        "Integrated dual-database architecture: MySQL for structured transactions and MongoDB for dynamic document models.",
        "Enhanced production API reliability, response validation, and status code consistency across core services.",
        "Collaborated with founding engineers to refactor endpoints for lower latency and consistent JSON payloads.",
      ],
      technologies: ["Flask", "Python", "MySQL", "MongoDB", "REST APIs", "Authentication", "CRUD"],
    },
  ],
  projects: [
    {
      slug: "data-analyst-agent",
      title: "Multi-Agent Data Analysis System",
      repoName: "Elango001/data-analyst-agent",
      repoUrl: "https://github.com/Elango001/data-analyst-agent",
      category: "AI & Multi-Agent",
      description:
        "Autonomous dataset cleaning, analysis, visualization, and sandboxed code execution pipeline orchestrated via LangGraph with multi-provider LLM support.",
      seoDescription:
        "Case study of a 5-stage LangGraph multi-agent data analysis pipeline built with FastAPI, React, sandboxed Python execution, and Gemini/GPT-4/Claude routing.",
      stack: ["FastAPI", "React", "LangGraph", "Python", "Gemini", "OpenAI", "Claude"],
      programmingLanguage: ["Python", "TypeScript", "JavaScript"],
      highlights: [
        "Dynamic multi-agent coordination loop with stateful graph transitions for iterative dataset refinement.",
        "Automated statistical profiling, correlation discovery, and algorithmic visualization synthesis.",
        "Sandboxed Python REPL execution environment for safe real-time computational graphs.",
        "Pluggable LLM provider abstraction supporting Gemini, GPT-4, and Claude with fallback routing.",
      ],
      metric: "Multi-LLM LangGraph Loop",
      caseStudy: {
        problem:
          "Exploratory data analysis across raw tabular datasets requires repetitive schema inspection, missing-value imputation, statistical profiling, chart generation, and iterative debugging. Single-prompt LLM wrappers struggle to maintain intermediate dataset state safely or recover when generated analysis code fails.",
        approach:
          "Model the entire analytical lifecycle as a stateful LangGraph execution graph instead of a stateless prompt chain. Separate dataset ingestion, preprocessing, statistical profiling, isolated Python code execution, and executive synthesis into dedicated agent nodes with shared typed state and pluggable multi-LLM routing across Gemini, GPT-4, and Claude.",
        architecture: [
          {
            stage: "Dataset Ingestion & Schema Validation",
            detail:
              "FastAPI ingestion endpoint parses uploaded tabular files, extracts schema types, null counts, and summary statistics into graph state.",
          },
          {
            stage: "Automated Data Preprocessing",
            detail:
              "Detects missingness patterns, normalizes inconsistent column formats, and prepares clean DataFrame snapshots for downstream analysis.",
          },
          {
            stage: "Statistical Profiling & Correlation Analysis",
            detail:
              "Computes distributions, correlation matrices, and feature relationships to guide targeted hypothesis generation.",
          },
          {
            stage: "Sandboxed Python Execution",
            detail:
              "Executes LLM-synthesized Python computations and visualization scripts inside an isolated execution environment returning stdout and chart artifacts.",
          },
          {
            stage: "Multi-LLM Routing & Report Synthesis",
            detail:
              "Provider abstraction layer routes reasoning and report synthesis across Gemini, OpenAI GPT-4, and Anthropic Claude with automatic fallback handling and React UI delivery.",
          },
        ],
        results: {
          summary:
            "Delivered a full-stack FastAPI + React multi-agent system automating end-to-end dataset ingestion through chart-backed executive synthesis.",
          metrics: [
            { label: "Graph Workflow Stages", value: "5 Nodes" },
            { label: "LLM Providers Routed", value: "3 (Gemini / GPT-4 / Claude)" },
            { label: "Execution Model", value: "Sandboxed Python REPL" },
            { label: "API Layer", value: "FastAPI REST" },
          ],
          outcomes: [
            "Stateful graph transitions preserve dataset schema and execution context across iterative analysis turns.",
            "Pluggable LLM provider abstraction avoids vendor lock-in and enables automatic fallback routing.",
            "Isolated Python execution prevents unsafe side effects during autonomous statistical and plotting runs.",
          ],
        },
      },
    },
    {
      slug: "polar-embedding-classifier",
      title: "Explainable Polar Coordinate Classifier",
      repoName: "Elango001/polar-embedding-classifier",
      repoUrl: "https://github.com/Elango001/polar-embedding-classifier",
      category: "Machine Learning",
      description:
        "Custom PyTorch classifier projecting deep representations into interpretable 2D polar space with centroid-based angular separation and OOD detection.",
      seoDescription:
        "Custom PyTorch Explainable AI classifier achieving 91% CIFAR-10 accuracy by projecting embeddings into 2D polar coordinates (r, θ) for centroid OOD detection.",
      stack: ["PyTorch", "Python", "Scikit-learn", "XAI", "CIFAR-10"],
      programmingLanguage: ["Python"],
      highlights: [
        "Trained custom neural network mapping high-dimensional feature embeddings to 2D polar coordinates (r, θ).",
        "Enforced angular loss formulation to guarantee geometric separation of class centroids.",
        "Implemented radial deviation metrics for transparent Out-of-Distribution (OOD) uncertainty quantification.",
        "Attained 91% classification test accuracy on the CIFAR-10 benchmark.",
      ],
      metric: "91% Test Accuracy",
      caseStudy: {
        problem:
          "Standard softmax classifiers compress high-dimensional latent representations into opaque probability logits, making model decisions difficult to visualize and often producing overconfident predictions on Out-of-Distribution (OOD) inputs outside the training manifold.",
        approach:
          "Replace opaque final-layer logit projection with a custom PyTorch architecture that maps deep feature representations directly onto a human-inspectable 2D polar coordinate plane (r, θ). Optimize an angular loss objective that aligns each of the 10 CIFAR-10 classes along distinct target angles while using radial magnitude for confidence and OOD rejection.",
        architecture: [
          {
            stage: "Convolutional Feature Extraction",
            detail:
              "Convolutional PyTorch backbone extracts spatial visual features from 32x32 RGB CIFAR-10 images.",
          },
          {
            stage: "2D Polar Embedding Projection",
            detail:
              "Learned bottleneck maps high-dimensional representations into Cartesian (x, y) coordinates converted to polar radius r and angle θ.",
          },
          {
            stage: "Angular Centroid Loss",
            detail:
              "Enforces uniform 36° angular separation across the 10 CIFAR-10 class centroids on the 2D unit circle.",
          },
          {
            stage: "Radial Out-of-Distribution Detection",
            detail:
              "Radial distance r and angular deviation from nearest class ray flag uncertain or out-of-distribution samples transparently.",
          },
        ],
        results: {
          summary:
            "Evaluated on the CIFAR-10 image classification benchmark, combining strong predictive accuracy with direct 2D geometric interpretability.",
          metrics: [
            { label: "CIFAR-10 Test Accuracy", value: "91%" },
            { label: "Embedding Space", value: "2D Polar (r, θ)" },
            { label: "Class Centroid Separation", value: "10 Classes (36° spacing)" },
            { label: "Uncertainty Mechanism", value: "Radial OOD Threshold" },
          ],
          outcomes: [
            "Achieved 91% test accuracy on CIFAR-10 without sacrificing visual 2D decision-boundary transparency.",
            "Angular loss keeps inter-class clusters geometrically separated around 10 explicit radial rays.",
            "Radial deviation metrics enable interpretable Out-of-Distribution filtering without a separate detector model.",
          ],
        },
      },
    },
    {
      slug: "vrm-avatar-animation",
      title: "Human Motion to VRM Avatar Animation",
      repoName: "Elango001/Human-Motion-to-VRM-Avatar-Animation-System",
      repoUrl: "https://github.com/Elango001/Human-Motion-to-VRM-Avatar-Animation-System",
      category: "Real-Time Systems",
      description:
        "Real-time 3D avatar animation system utilizing MediaPipe, Kalidokit, and Three.js with temporal landmark smoothing at 25 FPS.",
      seoDescription:
        "Browser-based 25 FPS human motion capture to 3D VRM avatar animation pipeline tracking 33 MediaPipe landmarks with Kalidokit IK and Three.js WebGL.",
      stack: ["Three.js", "MediaPipe", "Kalidokit", "React", "WebGL", "VRM"],
      programmingLanguage: ["JavaScript", "TypeScript"],
      highlights: [
        "Extracted 33 full-body anatomical landmark keypoints in real time via MediaPipe Holistic.",
        "Solved inverse kinematics and bone joint rotation matrices with Kalidokit.",
        "Rendered rigged 3D VRM models via Three.js with hardware-accelerated WebGL shaders.",
        "Engineered video-to-JSON landmark recording and temporal interpolation yielding fluid 25 FPS playback.",
      ],
      metric: "25 FPS Real-Time",
      caseStudy: {
        problem:
          "Marker-based motion capture rigs are expensive and inaccessible for browser-based 3D character animation, while raw monocular pose estimation exhibits frame-to-frame jitter and cannot drive rigged VRM humanoid skeletons without inverse kinematics.",
        approach:
          "Build a lightweight browser pipeline combining MediaPipe Holistic for monocular 33-point full-body landmark extraction, Kalidokit for kinematic bone quaternion solving, temporal smoothing for jitter reduction, and Three.js WebGL rendering for rigged VRM avatars alongside reusable Video-to-JSON pose export.",
        architecture: [
          {
            stage: "MediaPipe Landmark Extraction",
            detail:
              "Extracts 33 full-body 3D anatomical keypoints per frame from live webcam or recorded video streams.",
          },
          {
            stage: "Temporal Smoothing & JSON Serialization",
            detail:
              "Applies frame interpolation and exports compact Video-to-JSON motion tracks targeting consistent 25 FPS playback.",
          },
          {
            stage: "Kalidokit Inverse Kinematics",
            detail:
              "Solves constrained humanoid joint rotations (spine, shoulders, elbows, hips, knees) from raw landmark coordinates.",
          },
          {
            stage: "Three.js WebGL VRM Rendering",
            detail:
              "Applies solved Euler/quaternion transforms onto rigged 3D VRM character bones in hardware-accelerated WebGL.",
          },
        ],
        results: {
          summary:
            "Real-time client-side motion-to-avatar pipeline sustaining smooth 25 FPS rigged skeletal playback without dedicated mocap hardware.",
          metrics: [
            { label: "Playback Frame Rate", value: "25 FPS" },
            { label: "Tracked Landmarks", value: "33 Points / Frame" },
            { label: "IK Solver", value: "Kalidokit Rigged Rotations" },
            { label: "Serialization Format", value: "Video-to-JSON" },
          ],
          outcomes: [
            "Sustained 25 FPS real-time VRM skeletal animation directly in the browser via Three.js WebGL.",
            "Eliminated external mocap suits by retargeting 33 monocular MediaPipe landmarks through Kalidokit.",
            "Video-to-JSON export decouples pose capture from WebGL playback for deterministic replay and temporal smoothing.",
          ],
        },
      },
    },
  ],
  certifications: [
    {
      title: "IoT - Internet of Things",
      issuer: "NPTEL",
      badge: "Top 1% Nationwide Merit",
      highlight: true,
    },
    {
      title: "Java Programming",
      issuer: "NPTEL",
      badge: "Elite Certification",
      highlight: false,
    },
    {
      title: "Design Thinking",
      issuer: "NPTEL",
      badge: "Professional Certification",
      highlight: false,
    },
    {
      title: "Python & AI Foundation",
      issuer: "Infosys Springboard",
      badge: "Foundation Honors",
      highlight: true,
    },
    {
      title: "Data Analysis",
      issuer: "Accenture",
      badge: "Industry Simulation",
      highlight: false,
    },
  ],
};

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return resumeData.projects.find((project) => project.slug === slug);
}
