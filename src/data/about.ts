export interface SkillGroup {
  category: string;
  description: string;
  skills: {
    name: string;
    proficiency: number; // 0-100 visual gauge
    focus: string;
  }[];
}

export const ALL_CORE_TECHNOLOGIES = [
  "Python",
  "React",
  "JavaScript",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "Seaborn",
  "SQL",
  "MySQL",
  "Microsoft Excel",
  "Power BI",
  "Jupyter Notebook",
  "Machine Learning",
  "Deep Learning",
  "TensorFlow",
  "PyTorch",
  "OpenCV",
  "YOLO",
  "n8n",
  "Google Sheets",
  "APIs",
] as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Web & Frontend Engineering",
    description:
      "Building fast, responsive, accessible websites and web applications.",
    skills: [
      { name: "React", proficiency: 92, focus: "Component Architecture & SPAs" },
      { name: "JavaScript", proficiency: 92, focus: "Modern ES6+ & Async Flows" },
      { name: "Tailwind CSS", proficiency: 94, focus: "Design Systems & Responsive UI" },
      { name: "HTML & CSS", proficiency: 95, focus: "Semantic Markup & Accessibility" },
    ],
  },
  {
    category: "AI, Computer Vision & Machine Learning",
    description:
      "Turning visual data and business datasets into accurate intelligent systems.",
    skills: [
      { name: "Python", proficiency: 95, focus: "Core Engineering & ML Pipelines" },
      { name: "Machine Learning & Deep Learning", proficiency: 88, focus: "Prediction & Neural Models" },
      { name: "TensorFlow & PyTorch", proficiency: 86, focus: "Model Training & Inference" },
      { name: "OpenCV & YOLO", proficiency: 90, focus: "Real-Time Computer Vision" },
    ],
  },
  {
    category: "Data Analytics, BI & Automation",
    description:
      "Transforming raw records into dashboards, SQL insights, and automated workflows.",
    skills: [
      { name: "Pandas, NumPy & Jupyter", proficiency: 93, focus: "EDA & Data Cleaning" },
      { name: "Power BI & Microsoft Excel", proficiency: 92, focus: "KPI Dashboards & Automation" },
      { name: "SQL & MySQL", proficiency: 90, focus: "Database Querying & Models" },
      { name: "n8n, APIs & Google Sheets", proficiency: 92, focus: "Workflow Orchestration" },
    ],
  },
];

export const AGENCY_TIMELINE = [
  {
    phase: "Foundation",
    title: "Software Engineering & Python Core",
    detail:
      "Built a strong engineering foundation in Python, JavaScript, HTML, CSS, and algorithmic problem solving—focusing on clean, maintainable systems.",
  },
  {
    phase: "AI & Vision",
    title: "Computer Vision & Deep Learning",
    detail:
      "Expanded into Machine Learning, Deep Learning, TensorFlow, PyTorch, OpenCV, and YOLO—delivering real-time sign language translation, animal detection, and face recognition attendance tools.",
  },
  {
    phase: "Data & BI",
    title: "Data Analytics & Business Intelligence",
    detail:
      "Added structured analytics capabilities spanning Pandas, NumPy, Matplotlib, Seaborn, SQL, MySQL, Microsoft Excel, Power BI, and Jupyter Notebook for clear decision reporting.",
  },
  {
    phase: "Automation Agency",
    title: "Vignesh P – Technology & Automation Solutions",
    detail:
      "Unified web development, AI intelligence, business intelligence dashboards, n8n workflow automation, and API integrations to help businesses, clinics, startups, and institutions scale cleanly.",
  },
] as const;
