export const profile = {
  first: "AYUSH",
  last: "CHAUDHARY",
  tagline: "AI & ML Engineer in the making",
  line: "I build machine learning systems that actually ship — models, APIs, dashboards and the MLOps around them.",
  email: "ayushchaudharyx777@gmail.com",
  github: "https://github.com/ayushchaudharyx777-cmyk",
  linkedin: "https://www.linkedin.com/in/ayush-chaudhary-890bba294/",
};

export const about = [
  "I'm a B.Tech Computer Science (AI & ML) student at SRM Institute of Science and Technology, Kattankulathur — batch 2025–2029, originally from Kanpur.",
  "Most of my time goes into end-to-end ML projects: from raw data and model training to FastAPI services, Streamlit dashboards, drift monitoring and CI/CD.",
  "I'm part of the Research Wing at the Department of Computational Intelligence (CINTEL), I build desktop AI assistants like JARVIS for fun, and I spend my weekends at hackathons.",
];

export const projects = [
  {
    name: "FairShift",
    tag: "UN SDG 8 · Hackathon build",
    desc: "Decent-work platform for construction and hospital shift workers — transparent 2x overtime pay, voice-first AI hazard triage, fatigue guards and portable skill passports.",
    stack: ["Python", "FastAPI", "Cloud Run", "AI triage"],
    link: "https://github.com/ayushchaudharyx777-cmyk/fairshift",
  },
  {
    name: "Churn Prediction",
    tag: "End-to-end ML + MLOps",
    desc: "Predicts which telecom customers will churn, picks who to contact under a budget and explains every prediction with SHAP — shipped with MLflow, DVC, Docker and CI.",
    stack: ["XGBoost", "SHAP", "MLflow", "FastAPI"],
    link: "https://github.com/ayushchaudharyx777-cmyk/churn-prediction",
  },
  {
    name: "Predictive Maintenance",
    tag: "Industrial ML",
    desc: "Flags machines likely to fail in the next 24 hours from sensor, error and maintenance logs, names the component at risk and puts a cost on every alert policy.",
    stack: ["scikit-learn", "Streamlit", "Docker", "Airflow"],
    link: "https://github.com/ayushchaudharyx777-cmyk/predictive-maintenance",
  },
  {
    name: "Product Recommender",
    tag: "Retrieval + learning-to-rank",
    desc: "Four-source candidate retrieval re-ranked by a LightGBM LambdaRank model, with a content-based fallback so cold-start users still get good picks.",
    stack: ["LightGBM", "Item-KNN", "Streamlit", "FastAPI"],
    link: "https://github.com/ayushchaudharyx777-cmyk/product-recommender",
  },
  {
    name: "CareGuard",
    tag: "Elder care platform",
    desc: "Medication scheduling, adherence tracking and missed-dose alerts for an elderly patient and their care circle, with secure hashed-passcode auth.",
    stack: ["Python", "Auth", "Scheduling", "SQL"],
    link: "https://github.com/ayushchaudharyx777-cmyk/careguard-elder-care",
  },
  {
    name: "F1 2026 Encyclopedia",
    tag: "Interactive web",
    desc: "An ultra-technical interactive breakdown of Formula 1's 2026 regulation shake-up — pure HTML, CSS and JavaScript, zero dependencies.",
    stack: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/ayushchaudharyx777-cmyk/f1-2026-car-encyclopedia",
  },
];

export const journey = [
  { year: "2025", title: "B.Tech CSE (AI & ML)", place: "SRM IST, Kattankulathur", text: "Started my degree and went deep into Python, C and data structures." },
  { year: "2026", title: "Machine Learning with Python", place: "Training & internship", text: "Built three production-style ML projects: churn prediction, predictive maintenance and a recommender." },
  { year: "2026", title: "Research Wing", place: "Dept. of Computational Intelligence (CINTEL)", text: "Working with the department's research wing on AI and ML ideas." },
  { year: "Now", title: "Hackathons & builds", place: "Solo and team", text: "Shipping things like FairShift, JARVIS and a lot of late-night prototypes." },
];

export const skills = [
  { group: "Languages", items: "Python, C, C++, JavaScript, SQL" },
  { group: "ML & Data", items: "scikit-learn, XGBoost, LightGBM, SHAP, Pandas, NumPy" },
  { group: "Web & Backend", items: "FastAPI, Streamlit, Next.js, React, HTML/CSS" },
  { group: "MLOps & Tools", items: "MLflow, DVC, Docker, Airflow, Kubernetes, Git, GitHub Actions" },
];
