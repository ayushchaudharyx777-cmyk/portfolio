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
  "I'm part of the Research Wing at the Department of Computational Intelligence (CINTEL), and I spend most weekends at hackathons — solo more often than not. My first solo hackathon ended at #10 out of 675.",
  "Outside of college work I build things for fun: JARVIS, a voice-driven desktop AI assistant that runs on a local LLM, and interactive F1 tech encyclopedias, because Formula 1 is my other obsession.",
  "Where I'm headed: AI and ML engineering at a top global tech company. Right now that means shipping projects, grinding Google Cloud skill badges and getting better at DSA every week.",
];

export const hackathons = [
  { result: "#10", of: "/ 675", name: "PromptWars × SRM ACM", org: "Google for Developers × Hack2skill · Oct 2026", text: "My first solo hackathon. Built FairShift, a decent-work platform for shift workers, and got a Certificate of Appreciation." },
  { result: "Top 50", of: "Finalist", name: "CodeQuest National Tech Hackathon", org: "DotRepo on Unstop · Nov 2026", text: "Took FairShift from idea to a live prototype and cleared the prototype round into the national Top 50 finals." },
  { result: "96.3", of: "/ 100", name: "PromptWars × Catalyst", org: "Makers Need More × Hack2skill · Nov 2026", text: "Solo AI build day: shipped CareGuard, an elder-care and medication platform, in one sitting. Ranked 28 in the official code-analysis ranking." },
  { result: "18/18", of: "solved", name: "Operation Cymbal: Cold Room CTF", org: "Google Cloud Security × Hack The Box · Nov 2026", text: "Played solo as team Hack Nova using Google SecOps — cleared every challenge, ranked 420 of 1,716 teams." },
  { result: "24h", of: "build", name: "Designathon, SRM KTR", org: "Team hackathon · Aug 2026", text: "Built PhishGuard with my team: an AI phishing-email detector using Logistic Regression and Flask." },
  { result: "Live", of: "2026–27", name: "More on the board", org: "Gemini for Bharat · Hack UP 2026 · Nurn 2026 · DTU Seva First · Google Agents for Impact", text: "Submitted to Gemini for Bharat (Education track) and pitching FairShift at Hack Uttar Pradesh, Nurn and DTU's Seva First challenge. Agents for Impact is next." },
];

export const certs = [
  "Machine Learning with Python — Training, Internship & Excellence certificates (Mindenious Edutech)",
  "Google Cloud skill badges · Google Cloud Skills Arcade · GDG on Campus Learn with Communities",
  "Hack The Box certificate — Operation Cymbal CTF",
  "Certificate of Appreciation — PromptWars × SRM ACM",
];

export const projects = [
  {
    name: "FairShift",
    tag: "UN SDG 8 · Hackathon build",
    desc: "Decent-work platform for construction and hospital shift workers — transparent 2x overtime pay, voice-first AI hazard triage, fatigue guards and portable skill passports.",
    stack: ["Python", "FastAPI", "Cloud Run", "AI triage"],
    link: "https://github.com/ayushchaudharyx777-cmyk/fairshift",
    live: "https://fairshift-oely.onrender.com",
  },
  {
    name: "Churn Prediction",
    tag: "End-to-end ML + MLOps",
    desc: "Predicts which telecom customers will churn, picks who to contact under a budget and explains every prediction with SHAP — shipped with MLflow, DVC, Docker and CI.",
    stack: ["XGBoost", "SHAP", "MLflow", "FastAPI"],
    link: "https://github.com/ayushchaudharyx777-cmyk/churn-prediction",
    live: "https://churn-ayush.streamlit.app",
  },
  {
    name: "Predictive Maintenance",
    tag: "Industrial ML",
    desc: "Flags machines likely to fail in the next 24 hours from sensor, error and maintenance logs, names the component at risk and puts a cost on every alert policy.",
    stack: ["scikit-learn", "Streamlit", "Docker", "Airflow"],
    link: "https://github.com/ayushchaudharyx777-cmyk/predictive-maintenance",
    live: "https://maintenance-ayush.streamlit.app",
  },
  {
    name: "Product Recommender",
    tag: "Retrieval + learning-to-rank",
    desc: "Four-source candidate retrieval re-ranked by a LightGBM LambdaRank model, with a content-based fallback so cold-start users still get good picks.",
    stack: ["LightGBM", "Item-KNN", "Streamlit", "FastAPI"],
    link: "https://github.com/ayushchaudharyx777-cmyk/product-recommender",
    live: "https://recommender-ayush.streamlit.app",
  },
  {
    name: "CareGuard",
    tag: "Elder care platform",
    desc: "Medication scheduling, adherence tracking and missed-dose alerts for an elderly patient and their care circle, with secure hashed-passcode auth. Built solo in one day at PromptWars × Catalyst.",
    stack: ["FastAPI", "Auth", "Scheduling", "Render"],
    link: "https://github.com/ayushchaudharyx777-cmyk/careguard-elder-care",
  },
  {
    name: "JARVIS",
    tag: "Personal AI assistant",
    desc: "Iron-Man-style desktop assistant on a local LLM: Hinglish voice commands, face-recognition login, tool-calling agent, Spotify and Gmail control, OCR, file search and a lot more.",
    stack: ["Ollama", "CustomTkinter", "OpenCV", "Whisper"],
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
  { year: "Aug '26", title: "First hackathon", place: "Designathon, SRM KTR", text: "24 hours, one team, one working product: PhishGuard, an AI phishing-email detector." },
  { year: "Oct '26", title: "ML with Python — Internship", place: "Mindenious Edutech", text: "Shipped three production-style ML projects with MLOps, APIs and live dashboards; earned training, internship and excellence certificates." },
  { year: "Oct '26", title: "#10 of 675, solo", place: "PromptWars × SRM ACM", text: "First solo hackathon — built FairShift and finished in the top 10." },
  { year: "Nov '26", title: "National finalist", place: "CodeQuest · Catalyst · Cold Room CTF", text: "Top 50 at CodeQuest, 96.3/100 at PromptWars × Catalyst and 18/18 flags in a Google Cloud × Hack The Box CTF." },
  { year: "Now", title: "Research Wing & Google Cloud", place: "CINTEL · Skills Arcade · GDG on Campus", text: "Working with the department research wing, collecting Google Cloud skill badges and lining up the next hackathons." },
];

export const skills = [
  { group: "Languages", items: "Python, C, C++, JavaScript, SQL" },
  { group: "ML & Data", items: "scikit-learn, XGBoost, LightGBM, SHAP, Pandas, NumPy" },
  { group: "Web & Backend", items: "FastAPI, Streamlit, Next.js, React, HTML/CSS" },
  { group: "MLOps & Tools", items: "MLflow, DVC, Docker, Airflow, Kubernetes, Git, GitHub Actions" },
];
