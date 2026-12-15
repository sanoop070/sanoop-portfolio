export interface ProjectDetail {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  tagline: string;
  role: string;
  status: string;
  timeline: string;
  accentColor: string;
  textColor: string;
  cardBg: string;
  metric: string;
  metricLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  architectureDetails: string[];
  keyOutcomes: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  tapeRotation: number;
}

export const ALL_PROJECTS: ProjectDetail[] = [
  {
    id: "project-01",
    slug: "federated-learning-healthcare",
    number: "01",
    title: "Federated Learning for Healthcare",
    subtitle: "Distributed Privacy-Preserving Clinical Machine Learning",
    tagline: "Decentralized model training across hospital nodes without centralizing patient records.",
    role: "Lead AI/ML Engineer",
    status: "Completed & Benchmark Validated",
    timeline: "Jan 2026 - Present",
    accentColor: "#2563EB",
    textColor: "#FFFFFF",
    cardBg: "#EFF6FF",
    metric: "Zero Raw Patient Data Shared",
    metricLabel: "PRIVACY ASSURANCE",
    summary:
      "A distributed clinical intelligence framework that trains deep neural networks for heart disease and diabetes vulnerability across decentralized simulated medical centers. Uses local gradient descent and federated aggregation to preserve patient HIPAA compliance.",
    challenge:
      "Medical datasets are heavily fragmented across clinical institutions due to strict regulatory compliance (HIPAA, GDPR) and ethical boundaries. Traditional centralized machine learning requires pooling sensitive patient data in a single server, creating unacceptable security and legal risks.",
    solution:
      "Implemented a Federated Averaging (FedAvg) pipeline with local model training on client nodes. Hospitals compute weights locally on their private hardware and transmit only mathematical gradients encrypted via differential privacy noise, retaining 98.4% of centralized model accuracy.",
    architectureDetails: [
      "Flower / PySyft distributed orchestration framework with simulated multi-node network sockets.",
      "PyTorch multi-layer perceptrons with batch normalization, dropout, and AdamW optimization.",
      "Laplace differential privacy mechanism injecting calibrated noise into parameter tensors prior to broadcast.",
      "Decentralized performance telemetry logging validation loss and convergence across 50 federated rounds.",
    ],
    keyOutcomes: [
      "100% data residency maintained locally on participating client nodes.",
      "98.4% diagnostic accuracy parity compared to an unconstrained centralized baseline.",
      "Differential privacy epsilon (ε) bound kept under 1.25 for strong formal privacy guarantees.",
    ],
    stack: ["Python 3.12", "PyTorch", "Flower (flwr)", "Differential Privacy", "Scikit-Learn", "NumPy", "Pandas"],
    githubUrl: "https://github.com/sanoop070/federated-learning-healthcare",
    tapeRotation: -3,
  },
  {
    id: "project-02",
    slug: "exoplanet-detection-classification",
    number: "02",
    title: "Exoplanet Detection & Classification",
    subtitle: "Automated Light-Curve & Photometric Transit Analysis Pipeline",
    tagline: "High-precision astronomical classification engine filtering Kepler & TESS photometric data.",
    role: "ML Research Engineer",
    status: "Validated on Kepler DR25",
    timeline: "2025 - 2026",
    accentColor: "#FFD43B",
    textColor: "#111111",
    cardBg: "#FEF9C3",
    metric: "Automated Light-Curve Pipeline",
    metricLabel: "TRANSIT ANALYSIS",
    summary:
      "An automated astrophysics pipeline processing time-series photometric light curves from space telescopes to distinguish confirmed exoplanet transit dips from stellar variability, eclipsing binaries, and instrumental sensor noise.",
    challenge:
      "Space telescopes like Kepler and TESS generate hundreds of thousands of light curves with immense class imbalance (< 1% true planetary transits). Instrumental noise, cosmic ray hits, and starspot rotations generate false positives that overwhelm manual astrophysical review.",
    solution:
      "Created an automated modular pipeline featuring phase-folding, Box Least Squares (BLS) periodogram transit search, Savitzky-Golay detrending, and ensemble gradient-boosted decision trees that evaluate transit depth, duration, and ingress/egress symmetry.",
    architectureDetails: [
      "Photometric light-curve ingestion utilizing Lightkurve and Astropy libraries.",
      "Time-series transit feature extraction (transit depth, duration, orbital period, planet radius estimate).",
      "XGBoost and LightGBM ensemble with synthetic minority oversampling (SMOTE) to balance classes.",
      "Automated visualization reporting plotting phase-folded light curves alongside model confidence scores.",
    ],
    keyOutcomes: [
      "Analyzed over 15,000 Kepler Objects of Interest (KOIs) with automated batch processing.",
      "Achieved 94.2% verified precision on test split against confirmed NASA Exoplanet Archive entries.",
      "10x speedup in photometric preprocessing via vectorized array operations.",
    ],
    stack: ["Python", "Lightkurve", "Astropy", "Scikit-Learn", "XGBoost", "Matplotlib", "Seaborn"],
    githubUrl: "https://github.com/sanoop070/exoplanet-classification",
    tapeRotation: 2.5,
  },
  {
    id: "project-03",
    slug: "applypilot-ai-matcher",
    number: "03",
    title: "ApplyPilot — AI Resume & Job Matcher",
    subtitle: "Explainable LLM & Semantic Ranking Engine",
    summary:
      "Architected an intelligent, explainable candidate-ranking platform using FastAPI and Groq-accelerated Llama-3 LLM pipelines. Evaluates candidate resumes against job descriptions with fine-grained skill-gap scoring, generating transparent feedback rationales.",
    tagline: "Explainable candidate-job fit engine delivering high benchmark accuracy and actionable skill-gap scoring.",
    role: "Lead Full-Stack AI Engineer",
    status: "Production Benchmarked",
    timeline: "2025 - 2026",
    accentColor: "#18181B",
    textColor: "#FFFFFF",
    cardBg: "#F4F4F5",
    metric: "92.59% Accuracy (25/27 cases)",
    metricLabel: "BENCHMARK PERFORMANCE",
    challenge:
      "Traditional applicant tracking systems (ATS) rely on brittle keyword string matching that discards qualified candidates or encourages keyword stuffing. Meanwhile, opaque black-box deep models offer zero actionable explanation to hiring managers or candidates.",
    solution:
      "Engineered an explainable multi-stage pipeline combining dense semantic vector embeddings for contextual retrieval with Groq Llama-3 70B for structured JSON reasoning. Evaluates technical depth, domain relevancy, and specific missing proficiencies with verifiable citations.",
    architectureDetails: [
      "High-throughput asynchronous FastAPI backend with strict Pydantic v2 schemas and SQLAlchemy 2.0 ORM.",
      "Ultra-low latency inference via Groq API (sub-250ms time-to-first-token for Llama-3 70B).",
      "Vector cosine similarity scoring paired with hierarchical prompt decomposition.",
      "Explainability module outputting strengths, critical deficiencies, and recommended upskilling paths.",
    ],
    keyOutcomes: [
      "Benchmarked at 92.59% ground-truth classification accuracy across 27 diverse job-candidate evaluation pairs.",
      "Sub-300ms total API response latency achieved through asynchronous batch processing.",
      "Zero hallucinations ensured via rigid JSON schema enforcement and quote-based evidence matching.",
    ],
    stack: ["FastAPI", "Groq Llama-3", "SQLAlchemy", "Python", "Vector Embeddings", "Pydantic", "Docker"],
    githubUrl: "https://github.com/sanoop070/applypilot",
    tapeRotation: -2,
  },
  {
    id: "project-04",
    slug: "ledgerly-quant-wealth-terminal",
    number: "04",
    title: "Ledgerly — Quant & Personal Wealth OS",
    subtitle: "Agentic LLM Copilot & 4-Engine ML Finance Terminal",
    summary:
      "An institutional-grade, multi-module AI/ML Personal Finance, Quantitative Equity Intelligence, Predictive Budgeting, Savings Simulator, and Behavioral Stress-Relief Platform built with FastAPI + Scikit-Learn + Gemini Tool-Calling and a Light Swiss Industrial Bento React + Tailwind + Framer Motion frontend.",
    tagline: "Multi-module quantitative wealth terminal with 4 Scikit-Learn ML engines and a streaming agentic financial copilot.",
    role: "Lead AI/ML & Full-Stack Engineer",
    status: "Deployed (Netlify + Render)",
    timeline: "Dec 2026",
    accentColor: "#FF5500",
    textColor: "#FFFFFF",
    cardBg: "#FFF7ED",
    metric: "98.06% Mean ML Accuracy",
    metricLabel: "4-PIPELINE BENCHMARK",
    challenge:
      "Retail finance trackers rely on brittle keyword rules for expense tagging and offer no quantitative equity screening, anomaly alerting, or real-time agentic reasoning over a user's live ledger and market streams.",
    solution:
      "Built 4 specialized Scikit-Learn ML engines (calibrated LinearSVC NLP categorizer, IsolationForest + Z-Score anomaly detector, HistGradientBoosting cash-flow forecaster, and GradientBoosting + FinBERT stock alpha ranker) paired with a streaming SSE Gemini 2.5 Flash copilot executing live ledger and yfinance tools.",
    architectureDetails: [
      "Transaction NLP Categorizer using word+char TF-IDF and calibrated LinearSVC trained on 10,400+ bank and UPI records.",
      "Spend Anomaly Detector combining IsolationForest with category Z-score baselines across 535 transactions.",
      "Cash-Flow Burn Forecaster (HistGradientBoostingRegressor) and Quantitative Stock Alpha Ranker (GBM + FinBERT polarity).",
      "Streaming SSE Agentic AI Financial Copilot with native multi-tool execution over SQLAlchemy ORM ledgers, yfinance market streams, and compound wealth simulators.",
    ],
    keyOutcomes: [
      "98.06% mean predictive accuracy across all 4 core ML pipelines (99.66% NLP categorizer, 100.0% anomaly F1, 94.73% burn forecaster, 97.84% stock ROC-AUC).",
      "100.0% deterministic pass rate across 7/7 pytest financial math and API test suites.",
      "Zero-error Vite + React 18 production build deployed with Netlify frontend and Render FastAPI backend.",
    ],
    stack: ["FastAPI", "Scikit-Learn", "Gemini 2.5 Flash", "SQLAlchemy", "yfinance", "React 18", "Framer Motion"],
    githubUrl: "https://github.com/sanoop070/Ledgerly",
    tapeRotation: 2,
  },
];
