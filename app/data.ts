// ============================================================
//  EDIT YOUR CONTENT HERE — the page layout never needs touching.
//  Source of truth: Abida_Afrin_Professional_CV.pdf
// ============================================================

export const site = {
  name: "Abida Afrin",
  role: "Full Stack Developer & AI/ML Researcher",
  email: "afrinabida84@gmail.com",
  github: "https://github.com/afrinabida",
  linkedin: "https://www.linkedin.com/in/abida-afrin-37b6142a1/",
  scholar: "https://scholar.google.com/citations?view_op=list_works&hl=en&user=UkHmHVQAAAAJ",
  cv: "/Abida_Afrin_CV.pdf",          // opens in the browser (View)
  cvDownload: "/download-cv",         // forces a file download
  tagline:
    "I build production-ready web systems with Django, React and Next.js, and apply machine learning and computer vision to real problems. Rigorous research habits, practical engineering.",
  description:
    "Portfolio of Abida Afrin — full-stack developer (Django, DRF, React, Next.js, PostgreSQL) and AI/ML researcher with IEEE, AIP and Springer publications.",
};

export type Category = "Professional" | "Academic" | "Independent";
export type Project = {
  category: Category;
  domain: string;
  name: string;
  desc: string;
  tech: string[];
  link: string | null;
  initial: string;
  color: "blue" | "purple" | "green" | "orange" | "pink" | "teal";
  note?: string; // shown instead of a repo link
};

export const projects: Project[] = [
  {
    category: "Professional",
    domain: "Full Stack",
    name: "Multi-Tenant CRM & Sales Platform",
    desc: "Leads, contacts, accounts, deal pipelines, sales forecasting, tasks, meetings, bookings and support workflows — with sales automation, payment tracking, reporting dashboards, RBAC, dynamic custom fields and tenant/branch data isolation.",
    tech: ["React", "TypeScript", "Django", "DRF", "REST APIs"],
    link: null,
    initial: "CRM",
    color: "blue",
    note: "Client work · Code not public",
  },
  {
    category: "Professional",
    domain: "Full Stack",
    name: "Digital Newspaper Publishing Platform",
    desc: "Manages digital editions, content workflows and online publication. Built REST APIs, authentication, role-based access control, approval workflows and customised Django Admin interfaces.",
    tech: ["Django", "DRF", "React", "Next.js", "PostgreSQL"],
    link: null,
    initial: "NEWS",
    color: "purple",
    note: "Client work · Code not public",
  },
  {
    category: "Professional",
    domain: "Frontend",
    name: "Laravel Website Frontends",
    desc: "Responsive frontends for fashion, portfolio, travel agency, education agency, interior design, doctor appointment and manpower platforms, integrated with existing Laravel backends.",
    tech: ["Laravel", "JavaScript", "Bootstrap", "HTML", "CSS"],
    link: null,
    initial: "WEB",
    color: "teal",
    note: "Client work · 7 websites",
  },
  {
    category: "Independent",
    domain: "AI",
    name: "Bilingual Customer Support Chatbot",
    desc: "AI support bot that automatically detects Bengali or English, answers in the customer's language and resolves FAQ-based queries through the Gemini API.",
    tech: ["Python", "FastAPI", "Gemini API"],
    link: "https://github.com/afrinabida/customer-support-bot",
    initial: "BOT",
    color: "pink",
  },
  {
    category: "Academic",
    domain: "IoT · IEEE paper",
    name: "SmartParkX — Smart Parking",
    desc: "Real-time parking with RFID vehicle authentication, infrared slot monitoring and a web dashboard that controls the gate. Published at IEEE COMPAS 2025.",
    tech: ["Arduino", "ESP", "HTML", "CSS"],
    link: "https://github.com/afrinabida/SmartParkX",
    initial: "IoT",
    color: "orange",
  },
  {
    category: "Academic",
    domain: "Web",
    name: "B2B Imported Product Website",
    desc: "Lets businesses manage imported products, keep inventory and streamline purchasing through dedicated admin and business-user portals.",
    tech: ["PHP", "JavaScript", "HTML", "CSS"],
    link: "https://github.com/afrinabida/Business-to-Business-Imported-Product",
    initial: "B2B",
    color: "green",
  },
  {
    category: "Academic",
    domain: "IoT",
    name: "Tangible Smart Plant Watering",
    desc: "Interactive watering system with touch control, auto/manual modes and real-time OLED feedback driven by soil sensors.",
    tech: ["Arduino", "Sensors", "OLED"],
    link: null,
    initial: "H₂O",
    color: "teal",
    note: "Hardware project",
  },
];

export type ResearchStatus = "Published" | "Accepted" | "Presented";
export type Paper = {
  title: string;
  venue: string;
  year: number;
  status: ResearchStatus;
  publisher?: string;
  firstAuthor?: boolean;
  link?: string;
};

export const research: Paper[] = [
  {
    title: "BrainTD-Net: An Enhanced YOLO-Based Framework with Hybrid Attention for Brain Tumor Detection in MRI",
    venue: "MIET 2026", year: 2026, status: "Accepted", publisher: "Springer Nature LNNS",
  },
  {
    title: "Machine Learning Based Multi-Criteria Evaluation of Six Developed Countries for Mobility Decision Support",
    venue: "IEEE QPAIN 2026", year: 2026, status: "Presented", publisher: "IEEE", firstAuthor: true,
  },
  {
    title: "SmartParkX: A Real-Time IoT-Based Smart Parking System with RFID Authentication, Infrared Slot Monitoring, and Web-Controlled Gate Automation",
    venue: "IEEE COMPAS 2025", year: 2025, status: "Published", publisher: "IEEE",
    link: "https://doi.org/10.1109/COMPAS67506.2025.11381764",
  },
  {
    title: "A Critical Study on Applications of Differential Equations in Physics: Maxwell's Equation and Einstein's Equation to Black Hole Mechanics",
    venue: "ICMAE'25", year: 2025, status: "Published", publisher: "AIP Conference Proceedings",
  },
  {
    title: "The Impact of CAD Software Solutions on Efficiency and Sustainability in Textile and Apparel Manufacturing",
    venue: "ICTSE-2025, BUTex", year: 2025, status: "Presented", firstAuthor: true,
    link: "https://scholar.google.com/scholar?oi=bibs&cluster=17350132172255398832&btnI=1&hl=en",
  },
  {
    title: "The Trends and Interrelationships of Cybercrimes: Analyzing the Decline of Cyberbullying and the Rise of Other Cybercrimes in Recent Years",
    venue: "ICERIE 2025, SUST", year: 2025, status: "Presented", firstAuthor: true,
    link: "https://www.researchgate.net/publication/392127553",
  },
  {
    title: "Investigating the Root Causes of Air Pollution in Dhaka: A Statistical Analysis Using Correlation Heatmap",
    venue: "ICERIE 2025, SUST", year: 2025, status: "Presented",
    link: "https://www.researchgate.net/publication/392338297",
  },
  {
    title: "Projecting Bangladesh's Energy Future: Forecasting Gas, Electricity, and Consumption Trends to 2030",
    venue: "ICERIE 2025, SUST", year: 2025, status: "Presented",
    link: "https://scholar.google.com/scholar?oi=bibs&cluster=18143142450708013092&btnI=1&hl=en",
  },
  // ⚠ The three papers below were on the previous website but are NOT in the current CV.
  //    Keep them if they are yours and still current; otherwise delete them.
  {
    title: "Explainable Machine Learning for Human Ancestry Classification and AIM Discovery",
    venue: "IEEE QPAIN 2026", year: 2026, status: "Published", publisher: "IEEE",
  },
  {
    title: "Capturing Dialectal Variation in Code-Mixed Banglish through Multi-Task Transformers",
    venue: "IEEE WIECON-ECE 2025", year: 2025, status: "Published", publisher: "IEEE",
  },
  {
    title: "No meta-learning required: Modern pretrained features with simple classifiers achieve superior few-shot fine-grained recognition",
    venue: "ICEFT 2026", year: 2026, status: "Accepted",
  },
];

export const skillGroups = [
  { name: "Languages", icon: "{ }", items: ["Python", "JavaScript", "TypeScript", "PHP", "C++", "C#", "Java"] },
  { name: "Web & Backend", icon: "</>", items: ["React.js", "Next.js", "Django", "Django REST Framework", "FastAPI", "Laravel", "Bootstrap", "HTML5", "CSS3"] },
  { name: "AI & Data", icon: "∑", items: ["PyTorch", "TensorFlow", "Scikit-learn", "OpenCV", "Flower (Federated Learning)", "NumPy", "pandas", "Gemini API"] },
  { name: "Databases", icon: "⛁", items: ["PostgreSQL", "Oracle SQL", "MS SQL"] },
  { name: "IoT & Electronics", icon: "⌁", items: ["Arduino", "ESP32", "Multisim", "RFID", "Sensors"] },
  { name: "Design & Tools", icon: "✎", items: ["Git", "GitHub", "LaTeX", "Overleaf", "SPSS", "Illustrator", "Photoshop", "Office 365"] },
];

export const experience = {
  period: "JUN — SEP 2026",
  type: "Internship",
  title: "Full Stack Software Developer Intern",
  company: "Raktch Technology & Software",
  points: [
    "Built and enhanced a multi-tenant CRM covering leads, deal pipelines, forecasting, bookings, support workflows and reporting dashboards, with RBAC and tenant/branch data isolation.",
    "Developed REST APIs, authentication, approval workflows and customised Django Admin for a digital newspaper publishing platform.",
    "Delivered responsive frontends for seven Laravel client websites and integrated them with existing backends.",
  ],
  stack: ["React", "TypeScript", "Next.js", "Django", "DRF", "PostgreSQL", "Laravel"],
};

// Rotating focus line in the hero (all grounded in projects/research/thesis).
export const focusPhrases = [
  "full-stack web applications",
  "multi-tenant CRM systems",
  "vision-language models",
  "applied machine learning",
];

export const education = [
  {
    period: "2022 — Present",
    degree: "B.Sc. in Computer Science & Engineering",
    school: "American International University-Bangladesh",
    detail: "Major: Information Systems",
    score: "CGPA 3.65 / 4.00",
    thesis: "Region-Disentangled Vision-Language Learning for Zero-Shot Facial Expression Recognition",
  },
  {
    period: "2019 — 2022",
    degree: "Higher Secondary Certificate (Science)",
    school: "Dr. Mahbubur Rahman Mollah College",
    score: "GPA 5.00 / 5.00",
  },
  {
    period: "2012 — 2019",
    degree: "Secondary School Certificate (Science)",
    school: "Narsingdi Govt. Girls' High School",
    score: "GPA 4.83 / 5.00",
  },
];

export const highlights = [
  { kind: "Award", icon: "★", title: "Excellent Performance, Science Poster Contest", org: "Department of Physics, AIUB", when: "Spring 2022–23" },
  { kind: "Certification", icon: "✓", title: "Data Analysis with Python (80 hours)", org: "IIT, Jahangirnagar University · EDGE Project, ICT Division", when: "2024–25" },
  { kind: "Certification", icon: "✓", title: "Knowledge in Digital Manufacturing", org: "AIUB–BCU programme · British Council TNE grant", when: "2025" },
  { kind: "Certification", icon: "✓", title: "IT Essentials", org: "Cisco Networking Academy", when: "2022" },
  { kind: "Leadership", icon: "◆", title: "Executive, ESAB AIUB Unit", org: "Engineering Students' Association of Bangladesh · member since 2023", when: "2025 — Present" },
  { kind: "Volunteering", icon: "♥", title: "Volunteer, Shoktikonna Green Skills Summit", org: "Shoktikonna Leadership Cohort", when: "2025" },
];

const pubCount = research.filter((r) => r.status === "Published" || r.status === "Accepted").length;

export const facts: { value: string; unit: string; label: string; count?: { to: number; from?: number; decimals: number } }[] = [
  { value: "3.65", unit: "/4.00", label: "CGPA", count: { to: 3.65, decimals: 2 } },
  { value: String(research.length), unit: "", label: "Research papers", count: { to: research.length, decimals: 0 } },
  { value: String(pubCount), unit: "", label: "Published / accepted", count: { to: pubCount, decimals: 0 } },
  { value: String(projects.length), unit: "", label: "Projects built", count: { to: projects.length, decimals: 0 } },
];
