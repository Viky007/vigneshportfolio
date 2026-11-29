import { ProjectCategory, ProjectItem } from "@/types";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Web Development",
  "AI & Machine Learning",
  "Automation",
  "Python Development",
  "Data Analytics",
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "janma-kidswear-website",
    title: "JanmaKidswear Website",
    category: "Web Development",
    shortDescription:
      "Website development for a sustainable kidswear brand focused on clean storytelling, product discovery, and mobile responsiveness.",
    fullDescription:
      "Designed and developed a modern, brand-aligned web presence for Janma Kidswear—highlighting sustainable fabrics, thoughtful childhood-first design, and effortless browsing across mobile and desktop devices.",
    technologies: ["React", "Next.js", "Tailwind CSS", "Responsive UI", "SEO"],
    image: "/images/projects/janma-kidswear.jpg",
    imageAlt: "JanmaKidswear Website clean showcase preview",
    liveUrl: "https://janma-kidswear-website.vercel.app/",
    highlights: [
      "Brand-aligned visual hierarchy crafted for parents and modern D2C shoppers",
      "Mobile-first responsive layouts with crisp typography and fast page loads",
      "Structured product and brand storytelling sections with clear enquiry pathways",
    ],
    architectureSummary:
      "Built with modern React/Next.js components, semantic HTML, optimized static assets, and Vercel edge deployment.",
    featured: true,
  },
  {
    slug: "sri-ganesh-acupuncture-clinic",
    title: "Sri Ganesh Acupuncture Clinic Website",
    category: "Web Development",
    shortDescription:
      "A professional clinic website with treatment information, service sections, and accessible contact details for patients.",
    fullDescription:
      "Created a calm, trustworthy digital presence for Sri Ganesh Acupuncture Clinic, making it easy for patients to explore holistic treatment options, understand clinic services, and connect for consultations.",
    technologies: ["React", "Next.js", "Tailwind CSS", "Responsive Design", "SEO"],
    image: "/images/projects/sri-ganesh-acupuncture.jpg",
    imageAlt: "Sri Ganesh Acupuncture Clinic website interface preview",
    liveUrl: "https://sri-ganesh-acupuncture-hospital-web.vercel.app/",
    highlights: [
      "Patient-friendly navigation presenting treatments, philosophy, and clinic details clearly",
      "Accessible typography, calming clinical color balance, and fast mobile access",
      "Direct consultation contact actions designed for local healthcare visitors",
    ],
    architectureSummary:
      "Component-driven static-friendly web architecture optimized for healthcare discoverability, accessibility, and quick patient contact.",
    featured: true,
  },
  {
    slug: "real-time-sign-language-translator",
    title: "Real-Time Sign Language Translator",
    category: "AI & Machine Learning",
    shortDescription:
      "A computer vision application that recognizes sign language gestures and converts them into text and speech.",
    fullDescription:
      "An assistive computer vision system engineered in Python to detect and classify hand gestures in real time from a live camera feed, translating recognized signs into readable on-screen text and synthesized spoken output.",
    technologies: [
      "Python",
      "OpenCV",
      "TensorFlow",
      "Deep Learning",
      "Computer Vision",
    ],
    image: "/images/projects/sign-language-translator.jpg",
    imageAlt: "Real-Time Sign Language Translator computer vision visualization",
    highlights: [
      "Real-time webcam frame capture and landmark/gesture preprocessing with OpenCV",
      "Deep learning classification model translating hand signs into live text",
      "Text-to-speech output pipeline enabling immediate spoken communication",
    ],
    architectureSummary:
      "Modular Python inference pipeline combining OpenCV video capture, neural gesture classification, prediction smoothing, and audio synthesis.",
    featured: true,
  },
  {
    slug: "animal-detection-system",
    title: "Animal Detection System",
    category: "AI & Machine Learning",
    shortDescription:
      "AI-based animal detection using YOLO models for fast, accurate visual identification across image and video streams.",
    fullDescription:
      "Developed an automated computer vision detection pipeline powered by YOLO object detection models to identify and localize animals in camera feeds with bounding-box annotations and confidence scoring.",
    technologies: ["Python", "YOLO", "PyTorch", "OpenCV", "Computer Vision"],
    image: "/images/projects/animal-detection-yolo.jpg",
    imageAlt: "YOLO-based Animal Detection System bounding box preview",
    highlights: [
      "High-speed object detection using YOLO architecture for real-time inference",
      "Clear bounding-box overlays, class labels, and confidence threshold filtering",
      "Configurable alert and frame-logging hooks for monitoring workflows",
    ],
    architectureSummary:
      "PyTorch/YOLO inference engine paired with OpenCV frame processing for low-latency visual detection across recorded or live streams.",
    featured: false,
  },
  {
    slug: "face-recognition-attendance-system",
    title: "Face Recognition Attendance System",
    category: "Python Development",
    shortDescription:
      "Automated attendance management using facial recognition and Excel integration for effortless record keeping.",
    fullDescription:
      "Built a practical Python-based attendance automation system that identifies registered individuals via facial recognition from live camera input and logs timestamped attendance directly into structured Excel spreadsheets.",
    technologies: [
      "Python",
      "OpenCV",
      "Face Recognition",
      "Excel Automation",
      "Machine Learning",
    ],
    image: "/images/projects/face-recognition-attendance.jpg",
    imageAlt: "Face Recognition Attendance System with Excel logging preview",
    highlights: [
      "Automated face encoding matching to verify individuals without manual roll calls",
      "Duplicate-entry prevention per session with accurate date and timestamp logging",
      "Direct export and appending to clean, ready-to-share Excel attendance sheets",
    ],
    architectureSummary:
      "Python desktop/camera pipeline integrating facial feature extraction, identity matching, and automated spreadsheet generation.",
    featured: false,
  },
  {
    slug: "voicedesk-education-lead-automation",
    title: "VoiceDesk – Education Lead Management & Automation",
    category: "Automation",
    shortDescription:
      "A lead management system for educational institutions with enquiry tracking and workflow automation.",
    fullDescription:
      "Architected an end-to-end enquiry tracking and automation system tailored for educational institutions—centralizing prospective student leads, structuring follow-up stages, and automating notifications via workflows and APIs.",
    technologies: [
      "n8n",
      "Google Sheets",
      "APIs",
      "React",
      "Workflow Automation",
    ],
    image: "/images/projects/voicedesk-automation.jpg",
    imageAlt: "VoiceDesk Education Lead Management and Automation dashboard preview",
    highlights: [
      "Centralized enquiry intake and structured lead status tracking for admissions teams",
      "Automated n8n workflow triggers for instant notifications and follow-up reminders",
      "Synchronized spreadsheet/API reporting so counselors never lose track of prospects",
    ],
    architectureSummary:
      "Event-driven lead pipeline combining a clean intake interface, n8n workflow orchestration, API webhooks, and synchronized tracking sheets.",
    featured: true,
  },

  // Data Analytics & BI Projects
  {
    slug: "zepto-sales-influencer-analytics",
    title: "Zepto Sales & Influencer Impact Analysis",
    category: "Data Analytics",
    shortDescription:
      "End-to-end Business Intelligence project using SQL/MySQL, Power BI, and DAX to analyze Zepto sales performance and influencer revenue uplift.",
    fullDescription:
      "An end-to-end Business Intelligence solution converting transactional Zepto sales records into two interactive Power BI dashboards—Sales Performance and Influencer Impact. Includes SQL/MySQL data inspection and Order ID duplicate detection, clean data modeling, reusable DAX KPI measures, and interactive City and Category slicers.",
    technologies: ["Power BI", "SQL", "MySQL", "DAX", "Data Modeling"],
    image: "/images/projects/zepto-sales-influencer-analytics.png",
    imageAlt:
      "Zepto Sales and Influencer Impact Analysis Power BI dashboard screenshot",
    repoUrl: "https://github.com/Viky007/zepto-sales-influencer-analytics",
    highlights: [
      "SQL/MySQL validation pipeline with self-join Order ID duplicate detection and null checks",
      "Dual Power BI reports: Sales Performance Dashboard and Influencer Impact Dashboard",
      "Custom DAX KPIs tracking Total Revenue, Total Orders, Average Order Value, Influencer Revenue Share, and Revenue Uplift %",
      "Interactive City and Category slicers with cross-filtering across visuals",
    ],
    architectureSummary:
      "Transactional CSV dataset validated in MySQL, modeled in Power BI with structured DAX measures, and surfaced across two interactive executive dashboards.",
    featured: false,
  },

  // Data Analytics & BI Demonstration Projects
  {
    slug: "sales-performance-analysis-demo",
    title: "Sales Performance Analysis",
    category: "Data Analytics",
    isDemo: true,
    shortDescription:
      "Demo project showcasing regional revenue breakdown, category trends, seasonal growth tracking, and executive KPI visuals.",
    fullDescription:
      "Demonstration analytics workflow built on sample retail sales data to illustrate how fragmented order spreadsheets are cleaned in Pandas, queried via SQL, and visualized into clear regional and product-line KPIs.",
    technologies: ["Python", "Pandas", "Matplotlib", "Seaborn", "Power BI"],
    image: "/images/projects/demo-sales-performance.jpg",
    imageAlt: "Sample Sales Performance Analysis dashboard visualization",
    highlights: [
      "Demonstration workflow built on synthetic sample retail transaction data",
      "Multi-region revenue comparison, top-performing SKU rankings, and monthly trend lines",
      "Interactive filter patterns illustrating margin vs. volume performance analysis",
    ],
    architectureSummary:
      "Sample Jupyter Notebook cleaning pipeline feeding structured summary tables into a clean Power BI and Matplotlib visual layer.",
    featured: false,
  },
  {
    slug: "business-data-dashboard-demo",
    title: "Business Data Dashboard",
    category: "Data Analytics",
    isDemo: true,
    shortDescription:
      "Demo BI dashboard unifying finance, operations, and funnel metrics into interactive Power BI and executive KPI views.",
    fullDescription:
      "Sample Business Intelligence dashboard template demonstrating how leadership teams can monitor operational throughput, cash-flow summaries, and target attainment in one interactive Power BI workspace.",
    technologies: ["Power BI", "SQL", "MySQL", "Microsoft Excel", "DAX"],
    image: "/images/projects/demo-business-dashboard.jpg",
    imageAlt: "Sample Business Data Dashboard interface visualization",
    highlights: [
      "Demonstration template showcasing interactive cross-filtering across departments",
      "Sample SQL data model structured for fast star-schema KPI aggregations",
      "Clean executive layout highlighting revenue, expenses, and operational health",
    ],
    architectureSummary:
      "Relational MySQL demo schema connected to a Power BI semantic layer with custom DAX KPI measures.",
    featured: false,
  },
  {
    slug: "customer-data-analysis-demo",
    title: "Customer Data Analysis",
    category: "Data Analytics",
    isDemo: true,
    shortDescription:
      "Demo customer analytics project covering RFM segmentation, retention cohorts, and purchase frequency distributions.",
    fullDescription:
      "Demonstration analytics study using sample customer order histories to illustrate segmentation, repeat-purchase behavior, and retention cohort heatmaps built with Python, Pandas, and Seaborn.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Seaborn",
      "Jupyter Notebook",
    ],
    image: "/images/projects/demo-customer-analysis.svg",
    imageAlt: "Sample Customer Data Analysis cohort and segmentation visualization",
    highlights: [
      "Sample dataset demonstrating RFM (Recency, Frequency, Monetary) customer grouping",
      "Cohort retention matrix and customer lifetime distribution plots via Seaborn",
      "Clear segmentation takeaways formatted for marketing and retention planning",
    ],
    architectureSummary:
      "Reproducible Jupyter Notebook pipeline using Pandas groupby aggregations, NumPy scoring, and Seaborn statistical heatmaps.",
    featured: false,
  },
  {
    slug: "excel-automation-reporting-demo",
    title: "Excel Automation & Reporting",
    category: "Data Analytics",
    isDemo: true,
    shortDescription:
      "Demo automated Excel reporting workflow converting raw multi-sheet CSV exports into formatted executive summaries.",
    fullDescription:
      "Sample reporting automation blueprint demonstrating how Python and structured Microsoft Excel templates eliminate manual copy-pasting by validating raw CSV inputs and generating clean summary tables and charts.",
    technologies: ["Microsoft Excel", "Python", "Pandas", "SQL", "Automation"],
    image: "/images/projects/demo-excel-automation.svg",
    imageAlt: "Sample Excel Automation and Reporting workflow visualization",
    highlights: [
      "Demonstration pipeline illustrating automated CSV ingestion and schema validation",
      "Pre-formatted Excel summary tabs with pivot-ready tables and embedded KPI charts",
      "Designed to reduce repetitive weekly reporting time for operations teams",
    ],
    architectureSummary:
      "Python data-cleaning script paired with standardized Microsoft Excel summary templates for repeatable one-click refreshes.",
    featured: false,
  },
  {
    slug: "exploratory-data-analysis-demo",
    title: "Exploratory Data Analysis",
    category: "Data Analytics",
    isDemo: true,
    shortDescription:
      "Demo EDA notebook profiling missing values, outlier detection, correlation heatmaps, and distribution insights.",
    fullDescription:
      "Sample Exploratory Data Analysis (EDA) workflow inside Jupyter Notebook demonstrating structured data auditing, outlier diagnostics, correlation discovery, and visual storytelling prior to BI or ML modeling.",
    technologies: [
      "Jupyter Notebook",
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
    ],
    image: "/images/projects/demo-exploratory-analysis.svg",
    imageAlt: "Sample Exploratory Data Analysis charts and correlation visualization",
    highlights: [
      "Demonstration EDA workflow covering null-value profiling and outlier checks",
      "Correlation heatmaps, boxplots, and distribution histograms in Matplotlib & Seaborn",
      "Clean, documented notebook structure ready for stakeholder review",
    ],
    architectureSummary:
      "Structured Jupyter Notebook pipeline combining statistical profiling in Pandas/NumPy with clear diagnostic visualizations.",
    featured: false,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const DATA_ANALYTICS_DEMO_PROJECTS = PROJECTS.filter(
  (p) => p.category === "Data Analytics"
);
