import { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    shortDescription:
      "Business websites, portfolio websites, landing pages, and web applications.",
    fullDescription:
      "We design and engineer fast, conversion-focused websites and full-stack web applications tailored to your brand. From high-converting landing pages to custom client portals and clinic or institutional websites, every build is mobile-first, SEO-structured, and easy to manage.",
    iconName: "Globe",
    features: [
      "Custom responsive UI/UX built mobile-first for phones, tablets, and desktops",
      "SEO-ready semantic architecture with Open Graph tags, sitemap, and fast Core Web Vitals",
      "Lead capture forms, WhatsApp click-to-chat integration, and Google Sheets CRM sync",
      "Interactive dashboards, booking flows, and modern animations with Framer Motion",
      "Clean, maintainable React, Next.js, and TypeScript codebase",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "JavaScript",
      "HTML & CSS",
      "Framer Motion",
      "REST APIs",
    ],
    benefits: [
      "Build immediate trust and credibility with local and international clients",
      "Convert more visitors into enquiries with clear messaging and streamlined CTAs",
      "Load rapidly even on mobile networks to reduce bounce rates",
      "Scale cleanly from a starter presence to a full web application",
    ],
    useCases: [
      "Healthcare clinics presenting treatments, practitioner profiles, and appointment enquiries",
      "D2C and sustainable retail brands launching product showcases and brand storytelling",
      "Startups and consultants needing a high-converting SaaS or service landing page",
      "Educational institutions managing admissions info and student enquiry portals",
    ],
    deliverables: [
      "Complete responsive website source code",
      "SEO metadata, sitemap, and performance optimization",
      "Enquiry form with Google Sheets or email integration",
      "Deployment setup and post-launch walkthrough",
    ],
  },
  {
    slug: "ai-machine-learning",
    title: "AI & Machine Learning Solutions",
    shortTitle: "AI & Machine Learning",
    shortDescription:
      "AI-powered applications, computer vision, prediction models, and intelligent systems.",
    fullDescription:
      "We build practical, production-oriented AI and computer vision systems that solve real operational challenges. Whether you need real-time object detection with YOLO, facial recognition workflows, gesture interpretation, or custom predictive models, we turn ML research into dependable software.",
    iconName: "BrainCircuit",
    features: [
      "Custom computer vision pipelines for detection, tracking, and visual inspection",
      "Real-time object and wildlife/animal detection powered by YOLO architectures",
      "Facial recognition and gesture-to-text/speech assistive intelligence",
      "Predictive analytics, classification, and forecasting models on business datasets",
      "Model evaluation, optimization, and API wrapping for web or desktop apps",
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "OpenCV",
      "YOLO",
      "Machine Learning",
      "Deep Learning",
      "REST APIs",
    ],
    benefits: [
      "Automate visual monitoring and inspection tasks that previously required manual review",
      "Unlock insights and forecasts hidden inside historical operational data",
      "Deliver accessible, real-time intelligent interfaces for specialized users",
      "Deploy lightweight models tuned for practical hardware budgets",
    ],
    useCases: [
      "Real-time sign language recognition translating gestures into readable text and speech",
      "Automated attendance tracking using camera-based face recognition and spreadsheet logs",
      "YOLO-based wildlife, perimeter, or safety object detection from live video feeds",
      "Demand, churn, or patient-flow forecasting models for growing organizations",
    ],
    deliverables: [
      "Trained and evaluated ML/DL model weights and inference pipeline",
      "Clean Python codebase and API or desktop/web interface",
      "Accuracy metrics report and testing documentation",
      "Deployment guidance for local or cloud environments",
    ],
  },
  {
    slug: "ai-automation-n8n",
    title: "AI Automation & n8n",
    shortTitle: "AI Automation & n8n",
    shortDescription:
      "Workflow automation, AI agents, WhatsApp automation, and business process automation.",
    fullDescription:
      "Stop wasting hours copying leads between forms, spreadsheets, emails, and chat apps. We architect reliable n8n automation workflows, AI agents, and WhatsApp notification pipelines that connect your tools and run business processes automatically 24/7.",
    iconName: "Workflow",
    features: [
      "End-to-end n8n workflow design connecting forms, CRMs, email, and Google Sheets",
      "AI-powered agents for lead qualification, enquiry triage, and smart drafting",
      "Automated WhatsApp alerts, follow-up sequences, and appointment reminders",
      "Webhook listeners, scheduled sync jobs, and error-handling fallback paths",
      "Custom API connectors when off-the-shelf integrations fall short",
    ],
    technologies: [
      "n8n",
      "APIs & Webhooks",
      "Google Sheets",
      "Google Apps Script",
      "Python",
      "AI Agents",
      "WhatsApp Integration",
    ],
    benefits: [
      "Eliminate repetitive manual data entry and reduce human copy-paste errors",
      "Respond to prospective customers within seconds instead of hours",
      "Keep sales, admissions, or clinic teams aligned in a single live tracker",
      "Scale operational volume without proportionally increasing admin headcount",
    ],
    useCases: [
      "Instant lead capture from website forms to Google Sheets, CRM, and WhatsApp team alerts",
      "Educational institution admissions lead routing, status tracking, and automated follow-ups",
      "Automated daily summary reports compiled from orders, enquiries, or support tickets",
      "AI-assisted customer enquiry classification and draft response preparation",
    ],
    deliverables: [
      "Exported and live-deployed n8n workflow blueprints",
      "Connected webhook, Google Sheets, and messaging integrations",
      "Retry, validation, and failure notification safeguards",
      "Team training guide for monitoring and adjusting workflows",
    ],
  },
  {
    slug: "python-development",
    title: "Python Development",
    shortTitle: "Python Development",
    shortDescription:
      "Python applications, backend development, API integrations, and custom scripts.",
    fullDescription:
      "From resilient REST APIs and backend services to custom desktop utilities and data-processing scripts, we write clean, modular Python software built for reliability, maintainability, and speed of execution.",
    iconName: "Terminal",
    features: [
      "Custom backend services and RESTful APIs built for web and mobile frontends",
      "Third-party API integrations (payment gateways, CRMs, Google Workspace, messaging)",
      "File processing, PDF/CSV/Excel generation, and scheduled automation scripts",
      "Modular, well-documented codebases with structured logging and error handling",
      "Seamless integration with AI/ML pipelines and local hardware peripherals",
    ],
    technologies: [
      "Python",
      "REST APIs",
      "OpenCV",
      "Google Sheets API",
      "SQL / JSON",
      "Automation Scripts",
    ],
    benefits: [
      "Replace fragile manual spreadsheet or file workflows with dependable software",
      "Connect disconnected legacy tools and modern cloud services cleanly",
      "Accelerate delivery using Python's mature ecosystem of tested libraries",
      "Maintain and extend your tools easily with readable, structured code",
    ],
    useCases: [
      "Automated daily invoice, attendance, or compliance report generation",
      "Custom backend API powering a React or Next.js business portal",
      "Batch image, document, or database migration and validation utilities",
      "Integrating biometric or camera hardware outputs with Google Sheets or Excel",
    ],
    deliverables: [
      "Well-structured Python source code with dependency manifest",
      "Environment configuration and setup instructions",
      "Automated validation checks and error-handling logs",
      "Walkthrough and handover documentation",
    ],
  },
  {
    slug: "data-analytics",
    title: "Data Analytics & Business Intelligence",
    shortTitle: "Data Analytics & BI",
    shortDescription:
      "Transform raw data into meaningful insights. We help businesses understand their data through analysis, interactive dashboards, visualization, and automated reporting.",
    fullDescription:
      "Transform raw data into meaningful insights. We help businesses understand their data through analysis, interactive dashboards, visualization, and automated reporting—turning scattered spreadsheets, SQL databases, and operational logs into clear decision-making intelligence.",
    iconName: "BarChart3",
    features: [
      "Data Cleaning & Preprocessing to eliminate duplicates, missing values, and formatting inconsistencies",
      "Exploratory Data Analysis (EDA) & Business Performance Analysis with Python, Pandas, and NumPy",
      "Interactive Dashboard Development & Power BI Dashboards with executive KPI drill-downs",
      "Excel Data Analysis & Automation plus SQL / MySQL database querying and transformation",
      "Data Visualization & Automated Reports with Matplotlib, Seaborn, and scheduled pipelines",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "SQL",
      "MySQL",
      "Microsoft Excel",
      "Power BI",
      "Jupyter Notebook",
    ],
    benefits: [
      "Make faster, evidence-backed decisions with trusted KPIs instead of guesswork",
      "Save hours every week by automating repetitive Excel and reporting workflows",
      "Spot revenue trends, customer segments, and operational bottlenecks immediately",
      "Unify fragmented spreadsheets and SQL databases into a single source of truth",
    ],
    useCases: [
      "Sales performance tracking across regions, products, and monthly growth targets",
      "Executive Power BI and interactive business intelligence dashboards for leadership",
      "Customer segmentation, retention cohort analysis, and churn indicator reporting",
      "Automated weekly or monthly Excel/PDF management reports from SQL and CSV exports",
    ],
    deliverables: [
      "Cleaned, structured datasets and documented Jupyter Notebooks / Python scripts",
      "Interactive Power BI, Excel, or web-ready KPI dashboards",
      "Reusable SQL queries and automated reporting pipelines",
      "Metric definitions and stakeholder walkthrough guide",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export const DATA_ANALYTICS_OFFERINGS = [
  {
    number: "01",
    title: "Data Cleaning & Preprocessing",
    description:
      "Standardize messy spreadsheets, resolve missing values, remove duplicates, and validate schemas before analysis.",
  },
  {
    number: "02",
    title: "Exploratory Data Analysis (EDA)",
    description:
      "Uncover hidden patterns, distributions, outliers, and statistical correlations across your historical datasets.",
  },
  {
    number: "03",
    title: "Excel Data Analysis & Automation",
    description:
      "Transform manual workbooks with clean data models, pivot architectures, formulas, and automated refresh workflows.",
  },
  {
    number: "04",
    title: "Interactive Dashboard Development",
    description:
      "Build responsive, filterable KPI dashboards so teams can explore performance metrics in real time.",
  },
  {
    number: "05",
    title: "Power BI Dashboard Development",
    description:
      "Create executive-ready Power BI reports with DAX measures, data modeling, and drill-through visuals.",
  },
  {
    number: "06",
    title: "Python Data Analysis",
    description:
      "Process large datasets reliably using Python, Pandas, and NumPy for repeatable analytical pipelines.",
  },
  {
    number: "07",
    title: "Data Visualization & Reporting",
    description:
      "Communicate trends clearly with clean Matplotlib, Seaborn, and BI charts designed for non-technical leaders.",
  },
  {
    number: "08",
    title: "Business Performance Analysis",
    description:
      "Measure revenue drivers, conversion bottlenecks, unit economics, and operational efficiency.",
  },
  {
    number: "09",
    title: "SQL Database Analysis",
    description:
      "Write optimized SQL and MySQL queries, joins, aggregations, and views directly against relational databases.",
  },
  {
    number: "10",
    title: "Automated Reports",
    description:
      "Schedule recurring data pulls, transformations, and management summary reports with zero manual copy-pasting.",
  },
] as const;

export const DATA_ANALYTICS_TOOLS = [
  { name: "Python", role: "Core analytics & scripting", iconKey: "python" },
  { name: "Pandas", role: "Dataframes & wrangling", iconKey: "pandas" },
  { name: "NumPy", role: "Numerical computation", iconKey: "numpy" },
  { name: "Matplotlib", role: "Custom data charts", iconKey: "matplotlib" },
  { name: "Seaborn", role: "Statistical visuals", iconKey: "seaborn" },
  { name: "SQL", role: "Structured querying", iconKey: "sql" },
  { name: "MySQL", role: "Relational database analysis", iconKey: "mysql" },
  { name: "Microsoft Excel", role: "Spreadsheets & pivot models", iconKey: "excel" },
  { name: "Power BI", role: "Interactive BI dashboards", iconKey: "powerbi" },
  { name: "Jupyter Notebook", role: "Reproducible EDA notebooks", iconKey: "jupyter" },
] as const;

export const DATA_ANALYTICS_PROBLEMS = [
  {
    problem: "Scattered & Unclean Data",
    solution:
      "We consolidate CSVs, Excel files, and database exports into clean, standardized datasets ready for reliable reporting.",
  },
  {
    problem: "Hours Lost on Manual Reporting",
    solution:
      "We replace repetitive copy-paste spreadsheet routines with automated Python, Excel, and SQL reporting pipelines.",
  },
  {
    problem: "No Clear KPI Visibility",
    solution:
      "We design intuitive Power BI and interactive dashboards so leadership sees revenue, retention, and bottlenecks at a glance.",
  },
  {
    problem: "Underutilized Business Records",
    solution:
      "We apply Exploratory Data Analysis (EDA) to surface actionable trends in customer behavior, sales cycles, and operations.",
  },
] as const;

export const DATA_ANALYTICS_PROCESS = [
  {
    step: "01",
    title: "Data Audit & Goal Alignment",
    description:
      "Review your raw files, SQL databases, or Excel workbooks and define the exact KPIs your team needs.",
  },
  {
    step: "02",
    title: "Cleaning & Structuring",
    description:
      "Deduplicate records, fix formatting mismatches, handle missing values, and build clean data models.",
  },
  {
    step: "03",
    title: "Analysis & Insight Discovery",
    description:
      "Run Python, Pandas, and SQL analysis to uncover revenue patterns, segments, and anomalies.",
  },
  {
    step: "04",
    title: "Dashboard & Visual Reporting",
    description:
      "Build interactive Power BI, Excel, or Python visual reports tailored for quick executive review.",
  },
  {
    step: "05",
    title: "Automation & Handover",
    description:
      "Automate recurring refreshes and provide clear documentation so your team runs reports effortlessly.",
  },
] as const;

export const CORE_SERVICE_OPTIONS = [
  "Website Development",
  "AI & Machine Learning Solutions",
  "AI Automation & n8n",
  "Python Development",
  "Data Analytics & Business Intelligence",
] as const;

export const DATA_ANALYTICS_ENQUIRY_OPTIONS = [
  "Data Cleaning & Preprocessing",
  "Excel Data Analysis",
  "Power BI Dashboard Development",
  "Python Data Analysis",
  "SQL Data Analysis",
  "Data Visualization",
  "Business Intelligence Dashboard",
  "Automated Reporting",
] as const;

export const SERVICE_SELECT_OPTIONS = [
  ...CORE_SERVICE_OPTIONS,
  ...DATA_ANALYTICS_ENQUIRY_OPTIONS,
  "Multiple Services / Custom Solution",
] as const;

export const ANALYTICS_TOOL_PREFERENCES = [
  "Excel",
  "Power BI",
  "Python",
  "SQL",
  "No Preference",
  "Not Sure",
] as const;

export function isDataAnalyticsService(serviceName: string): boolean {
  if (!serviceName) return false;
  if (serviceName === "Data Analytics & Business Intelligence") return true;
  if (serviceName === "Data Analytics") return true;
  return (DATA_ANALYTICS_ENQUIRY_OPTIONS as readonly string[]).includes(
    serviceName
  );
}
