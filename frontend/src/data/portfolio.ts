// ─────────────────────────────────────────────────────────────
//  Single source of truth for the portfolio's content.
//  Edit this file to update projects, education, experience, etc.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Jawwad Ahnaf",
  handle: "anxff.xo",
  roles: ["Applied AI Engineer", "ML Engineer", "Full-Stack Builder", "Deep Learning Enthusiast"],
  currently: "M.Sc. Data Science @ Loyola College",
  tagline:
    "I build intelligent systems end-to-end: from data pipelines and model training to the product people actually use.",
  about: [
    "I'm a Data Science postgraduate student at Loyola College (9.14 GPA in my first semester), building on a B.Sc. in Data Science where I graduated as a University Rank Holder (8.96 CGPA).",
    "My work spans deep learning (fine-tuned transformers for emotion and stress detection), multimodal RAG and agentic AI workflows, graph neural networks, explainable ML, and the full-stack products that put those models in front of people, from FastAPI and Flask backends to React and Next.js frontends.",
    "Before my master's, I spent two years as an Instructor Trainee teaching Python, C, C++ and Java to 300+ students, and worked as a Data Analyst Intern building EDA workflows and Power BI dashboards.",
  ],
  email: "jawwadahnaf04@gmail.com",
  phone: "+91 8870073991",
  location: "Tamil Nadu, India",
  resume: "/Ahnaf.pdf",
  github: "https://github.com/DjAhnaf17",
  githubUser: "DjAhnaf17",
  linkedin: "https://www.linkedin.com/in/jawwad-ahnaf-998727387",
  whatsapp: "https://wa.me/918870073991",
};

export type ProjectCategory = "Deep Learning" | "Machine Learning" | "Data Analytics" | "Full-Stack";

export interface Project {
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  category: ProjectCategory;
  repo?: string;
  live?: string;
  featured?: boolean;
  status?: "Research" | "In Progress" | "Live";
  year: string;
}

export const projects: Project[] = [
  {
    title: "Med-Predict",
    tagline: "AI symptom triage, multimodal scanning & clinical platform",
    description:
      "A full-stack healthcare research platform uniting a 3D public showcase, patient AI workspace, doctor consultation suite, and admin command center—with XGBoost symptom triage (41 diseases · 131 symptoms), hybrid RAG, Gemini 2.5 Flash vision scanning, WebRTC video visits, and tamper-evident signed prescriptions.",
    highlights: [
      "XGBoost (41 diseases · 131 symptoms) paired with hybrid BM25/ChromaDB RAG, citations & LangGraph chat (optional MedGemma)",
      "Gemini 2.5 Flash lab/prescription scanner (zero raw storage), Sam AI companion & 41-condition well-being plan",
      "Doctor portal with AI pre-visit brief, SOAP note drafter, WebRTC visits & HMAC-SHA256 QR-signed prescriptions",
      "Admin copilot, interactive 3D Chennai specialist map, Supabase PostgreSQL + RLS & hardened OTP/session auth",
    ],
    tech: ["Next.js", "TypeScript", "FastAPI", "XGBoost", "LangGraph", "Gemini 2.5", "Supabase", "Prisma"],
    category: "Machine Learning",
    repo: "https://github.com/DjAhnaf17/Med-Predict",
    live: "https://med-predict-psi.vercel.app",
    featured: true,
    status: "Live",
    year: "2026",
  },
  {
    title: "ChennaiPulse",
    tagline: "Geospatial ride demand forecasting platform",
    description:
      "A big-data ride demand forecasting platform for Chennai combining Uber H3 hexagonal spatial indexing, tree regression, a FastAPI backend, Supabase, and interactive 3D MapLibre visualizations.",
    highlights: [
      "H3 hexagonal zoning with synthetic trip scenarios & monsoon toggles",
      "Tree-based demand regression served via FastAPI + Supabase",
      "Interactive 3D map UI built with React, TypeScript, MapLibre GL & Three.js",
    ],
    tech: ["React", "TypeScript", "FastAPI", "H3", "MapLibre GL", "Supabase"],
    category: "Machine Learning",
    repo: "https://github.com/DjAhnaf17/ChennaiPulse",
    live: "https://chennaipulse.vercel.app",
    status: "Live",
    year: "2026",
  },
  {
    title: "THADAM (தடம்)",
    tagline: "Offline AI digital investigation intelligence showcase",
    description:
      "Interactive animated showcase for a sovereign, local-first AI investigation platform built with our team for the TN Police Hackathon 2026—turning fragmented cybercrime evidence (CDR, IPDR, CAF, bank statements) into verifiable, Tamil/English investigative intelligence.",
    highlights: [
      "Showcases 9-agent LangGraph orchestration running 100% offline via llama.cpp & PostgreSQL",
      "Read-only SHA-256 evidence integrity, append-only audit logs & human-in-the-loop checkpoints",
      "Interactive 3D constellation & scroll choreography built with Three.js, GSAP ScrollTrigger & Anime.js",
    ],
    tech: ["Three.js", "GSAP", "Anime.js", "LangGraph", "llama.cpp", "FastAPI"],
    category: "Deep Learning",
    repo: "https://github.com/DjAhnaf17/Thadam-Digital-Investigation-Intelligence",
    live: "https://djahnaf17.github.io/Thadam-Digital-Investigation-Intelligence/",
    featured: true,
    status: "Live",
    year: "2026",
  },
  {
    title: "Royal Hajj & Umrah",
    tagline: "E-commerce & pilgrimage services platform",
    description:
      "A production-ready Next.js App Router platform for pilgrimage coordination and e-commerce, with authentication, payments, transactional email and an admin console.",
    highlights: [
      "Supabase Auth + PostgreSQL with Row Level Security, Prisma ORM",
      "Razorpay payments and Resend transactional email",
      "Motion-driven UI with Tailwind CSS v4",
    ],
    tech: ["Next.js", "TypeScript", "Prisma", "Supabase", "Razorpay"],
    category: "Full-Stack",
    repo: "https://github.com/DjAhnaf17/royalhajjumrahservices",
    live: "https://royal-hajj-umrah.vercel.app",
    status: "Live",
    year: "2026",
  },
  {
    title: "MindFree",
    tagline: "AI-powered mental wellness assistant",
    description:
      "Detects stress level and emotional state from free text using fine-tuned transformer models, then recommends a personalised coping technique (guided breathing, grounding, calming sounds) that adapts to user feedback.",
    highlights: [
      "Fine-tuned DistilBERT & RoBERTa for emotion + stress classification",
      "Mood tracking, adaptive recommendations and crisis helpline support",
      "Accompanied by a research paper on methodology and evaluation",
    ],
    tech: ["PyTorch", "Hugging Face", "FastAPI", "React", "NLP"],
    category: "Deep Learning",
    repo: "https://github.com/DjAhnaf17/MindFree",
    featured: true,
    status: "Research",
    year: "2026",
  },
  {
    title: "FinVerse AI",
    tagline: "Explainable multi-model financial risk platform",
    description:
      "An explainable financial risk platform unifying credit risk scoring (XGBoost/LightGBM vs. Tabular NN + SHAP), imbalanced fraud detection, market volatility forecasting, and loan default survival analysis in one transparent, regulator-ready web app.",
    highlights: [
      "Credit risk scoring comparing XGBoost/LightGBM vs. Tabular NN with SHAP explanations",
      "Imbalanced fraud detection using autoencoders, SMOTE & focal loss",
      "Volatility forecasting (LSTM/GRU/TFT) and default survival analysis (DeepSurv)",
    ],
    tech: ["XGBoost", "LightGBM", "PyTorch", "SHAP", "LSTM / TFT", "DeepSurv"],
    category: "Machine Learning",
    repo: "https://github.com/DjAhnaf17/FinVerse-AI",
    status: "In Progress",
    year: "2026",
  },
  {
    title: "Benzenoid Graph Learning",
    tagline: "Graph neural networks for chemical graphs",
    description:
      "A research prototype that generates valid benzenoid (polyhex) molecular graphs and predicts the anti-forcing number with GCN and GraphSAGE, with interactive Streamlit and Flask interfaces for exploring structures.",
    highlights: [
      "GCN vs. GraphSAGE model comparison on generated molecular graphs",
      "REST API for catalog search, analytics, comparison and CSV export",
      "Interactive 3D Plotly graph visualisation",
    ],
    tech: ["PyTorch Geometric", "NetworkX", "Flask", "Streamlit", "Plotly"],
    category: "Deep Learning",
    repo: "https://github.com/DjAhnaf17/Graph_Theoritic_for_Chemical_Graph_Learning",
    featured: true,
    status: "Research",
    year: "2026",
  },
  {
    title: "Smart-Presence",
    tagline: "Attendance management with face recognition",
    description:
      "A college attendance management system with manual and live face-recognition workflows for students, staff, and administrators—storing only biometric embeddings with opt-in consent. Evolved from an earlier Flask prototype.",
    highlights: [
      "Role-based portals for students, staff and admins with RBAC",
      "Browser-side face detection + server-side embedding matching (pgvector)",
      "Timetables, syllabus tracking, assignments and attendance reports",
    ],
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "pgvector"],
    category: "Full-Stack",
    repo: "https://github.com/DjAhnaf17/Smart-Presence",
    status: "In Progress",
    year: "2026",
  },
  {
    title: "PlotPlus",
    tagline: "ML property price predictor",
    description:
      "A full-stack web application that predicts property prices in real time from area, rooms, location and other features using trained regression models.",
    highlights: ["Trained ML pipeline served via Flask", "PostgreSQL-backed prediction history", "Deployed on Render"],
    tech: ["Python", "Flask", "PostgreSQL", "Scikit-learn"],
    category: "Machine Learning",
    repo: "https://github.com/DjAhnaf17/PlotPlus",
    live: "https://plotplus.onrender.com/",
    status: "Live",
    year: "2026",
  },
  {
    title: "3D Solar System",
    tagline: "Interactive 3D space exploration & rocket flight",
    description:
      "An interactive Three.js model of the Solar System with all eight planets, procedurally generated textures, rings, asteroid belt, Halley's Comet, and a flyable rocket mode with autopilot and parking orbits.",
    highlights: [
      "Procedural textures generated at startup with zero external image assets",
      "Rocket flight mode with cockpit/chase cameras, autopilot & discovery log",
      "Responsive desktop/touch UI auto-deployed to GitHub Pages",
    ],
    tech: ["Three.js", "JavaScript", "Vite", "WebGL"],
    category: "Full-Stack",
    repo: "https://github.com/DjAhnaf17/3D-Solar-System",
    live: "https://djahnaf17.github.io/3D-Solar-System/",
    status: "Live",
    year: "2026",
  },
  {
    title: "MedInsure AI",
    tagline: "Medical insurance cost predictor",
    description:
      "An end-to-end ML web app that predicts medical insurance costs from health and lifestyle data, analyses risk level and tracks prediction history on an analytics dashboard.",
    highlights: ["Linear regression pipeline", "Risk analysis + analytics dashboard", "PostgreSQL prediction history"],
    tech: ["Python", "Flask", "PostgreSQL", "Scikit-learn"],
    category: "Machine Learning",
    repo: "https://github.com/DjAhnaf17/MedInsure-AI-Medical-Insurance-Cost-Predictor",
    status: "In Progress",
    year: "2026",
  },
  {
    title: "Premier League Dashboard",
    tagline: "Power BI sports analytics",
    description:
      "An interactive Power BI dashboard analysing Premier League standings, team and player stats, possession and salaries across a full season of match data.",
    highlights: ["Modelled 10+ related CSV datasets", "Team vs. player performance drill-downs", "Salary vs. performance analysis"],
    tech: ["Power BI", "DAX", "Excel", "Data Modelling"],
    category: "Data Analytics",
    repo: "https://github.com/DjAhnaf17/PremierLeague-Dashboard",
    year: "2026",
  },
  {
    title: "Royal Suppliers",
    tagline: "Luxury event management website",
    description:
      "The official website for Royal Suppliers VNB, a premium event decor and event management business in Vaniyambadi, showcasing its services and catalog with a responsive, fast-loading design.",
    highlights: ["Responsive multi-section site", "Service catalog", "Deployed on a custom domain"],
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Full-Stack",
    repo: "https://github.com/DjAhnaf17/royalsuppliersvnb",
    live: "https://royalsuppliersvnb.in/",
    status: "Live",
    year: "2026",
  },
];

export interface TimelineEntry {
  title: string;
  org: string;
  period: string;
  description: string;
  score?: string;
  logo?: string;
  current?: boolean;
}

export const education: TimelineEntry[] = [
  {
    title: "M.Sc. Data Science",
    org: "Loyola College",
    period: "2026 – Present",
    description:
      "Postgraduate study in advanced machine learning, deep learning, statistical modelling and big-data systems, with research in NLP and graph neural networks.",
    score: "9.14 GPA · Semester 1",
    current: true,
    logo: "/images/loyola.png",
  },
  {
    title: "B.Sc. Data Science",
    org: "Islamiah College (Autonomous)",
    period: "2022 – 2025",
    description:
      "Data architectures, algorithms and machine learning. Graduated with high proficiency as a University Rank Holder.",
    score: "8.96 CGPA",
    logo: "/images/Logo.png",
  },
  {
    title: "Higher Secondary",
    org: "Islamiah Boys Higher Secondary School",
    period: "2021 – 2022",
    description: "Foundational education with emphasis on Science and Mathematics.",
    score: "79%",
    logo: "/images/logo2.png",
  },
];

export const experience: TimelineEntry[] = [
  {
    title: "Data Analyst Intern",
    org: "Intuitive Technosys (I.T Computer Education)",
    period: "Jul 2024 – Dec 2025",
    description:
      "Performed EDA with Pandas, NumPy, Matplotlib and Seaborn, and designed interactive Power BI and Excel dashboards to track key metrics for stakeholders.",
    logo: "/images/ITLogo.png",
  },
  {
    title: "Instructor Trainee",
    org: "Intuitive Technosys (I.T Computer Education)",
    period: "Jul 2022 – Jun 2024",
    description:
      "Designed and delivered structured hands-on training in Python, C, C++ and Java for 300+ students and working professionals. Mentored mini-projects and debugging sessions.",
    logo: "/images/ITLogo.png",
  },
];

export const stats = [
  { value: 13, suffix: "+", label: "Projects built" },
  { value: 9.14, decimals: 2, label: "M.Sc. GPA (Sem 1)" },
  { value: 2, suffix: "+", label: "Years teaching" },
  { value: 300, suffix: "+", label: "Students mentored" },
];
