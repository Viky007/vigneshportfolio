import { PricingTier } from "@/types";

/**
 * Editable Pricing Configuration
 * NOTE: Update startingPrice, billingNote, or includes values here anytime.
 * All prices are indicative "Starting From" placeholders; final quotes depend on scope.
 */
export const PRICING_TIERS: PricingTier[] = [
  // Website Development
  {
    id: "web-landing",
    category: "Website Development",
    name: "Landing Page",
    startingPrice: "₹4,999",
    billingNote: "Starting From • Indicative",
    description:
      "A high-converting single-page presence for product launches, campaigns, or personal portfolios.",
    includes: [
      "Custom mobile-first responsive design",
      "Smooth animations & clear call-to-action flow",
      "Enquiry form with Google Sheets or email sync",
      "Basic SEO metadata & fast deployment",
    ],
    serviceValue: "Website Development",
  },
  {
    id: "web-business",
    category: "Website Development",
    name: "Business Website",
    startingPrice: "₹11,999",
    billingNote: "Starting From • Indicative",
    description:
      "A complete multi-page website for clinics, startups, institutes, and service businesses.",
    includes: [
      "Up to 6 custom-designed responsive pages",
      "WhatsApp click-to-chat & enquiry tracking",
      "On-page SEO, sitemap, & Open Graph setup",
      "Performance optimization & handover guide",
    ],
    serviceValue: "Website Development",
    highlighted: true,
  },
  {
    id: "web-app",
    category: "Website Development",
    name: "Advanced Web Application",
    startingPrice: "Custom Quote",
    billingNote: "Scoped to Requirements",
    description:
      "Interactive portals, dashboards, booking tools, or full-stack web applications with custom APIs.",
    includes: [
      "Custom React / Next.js & TypeScript architecture",
      "Authentication, databases, or third-party APIs",
      "Role-based workflows & admin views",
      "Dedicated testing & post-launch support",
    ],
    serviceValue: "Website Development",
  },

  // Data Analytics (Dedicated Category)
  {
    id: "da-excel",
    category: "Data Analytics",
    name: "Excel Data Analysis",
    startingPrice: "₹3,999",
    billingNote: "Starting From • Placeholder",
    description:
      "Clean messy spreadsheets, build structured data models, pivot summaries, and automated Excel formulas.",
    includes: [
      "Data cleaning, deduplication & validation",
      "Pivot tables, KPI formulas & dynamic charts",
      "Structured multi-sheet workbook templates",
      "Clear handover walkthrough",
    ],
    serviceValue: "Excel Data Analysis",
    ctaLabel: "Get a Quote",
  },
  {
    id: "da-python",
    category: "Data Analytics",
    name: "Python Data Analysis",
    startingPrice: "₹6,999",
    billingNote: "Starting From • Placeholder",
    description:
      "Exploratory data analysis, statistical insights, and repeatable Pandas / NumPy pipelines in Jupyter Notebook.",
    includes: [
      "Dataset profiling, cleaning & transformation",
      "Exploratory analysis with Pandas & NumPy",
      "Visual charts in Matplotlib & Seaborn",
      "Documented Jupyter Notebook & Python script",
    ],
    serviceValue: "Python Data Analysis",
    ctaLabel: "Get a Quote",
    highlighted: true,
  },
  {
    id: "da-powerbi",
    category: "Data Analytics",
    name: "Power BI Dashboard",
    startingPrice: "₹9,999",
    billingNote: "Starting From • Placeholder",
    description:
      "Interactive executive Power BI dashboards with clean data modeling, DAX KPIs, and drill-down filters.",
    includes: [
      "Data source connection (Excel, CSV, or SQL)",
      "Relational data modeling & custom DAX KPIs",
      "Interactive multi-view Power BI visuals",
      "Dashboard usage guide for stakeholders",
    ],
    serviceValue: "Power BI Dashboard Development",
    ctaLabel: "Get a Quote",
  },
  {
    id: "da-reporting",
    category: "Data Analytics",
    name: "Business Reporting & Automation",
    startingPrice: "₹7,999",
    billingNote: "Starting From • Placeholder",
    description:
      "Automated recurring business reports combining SQL queries, Python scripts, and scheduled summary outputs.",
    includes: [
      "SQL / MySQL or multi-file data consolidation",
      "Automated weekly or monthly summary reports",
      "Exception alerts & quality checks",
      "Custom scope available for larger teams",
    ],
    serviceValue: "Automated Reporting",
    ctaLabel: "Get a Quote",
  },

  // AI & Automation
  {
    id: "auto-basic",
    category: "AI & Automation",
    name: "Basic Workflow Automation",
    startingPrice: "₹4,999",
    billingNote: "Starting From • Indicative",
    description:
      "Connect forms, Google Sheets, email, and CRMs using n8n to eliminate manual data entry.",
    includes: [
      "Up to 2 core automated n8n workflows",
      "Webhook & Google Sheets / CRM integration",
      "Validation checks & error notifications",
      "Documentation & workflow walkthrough",
    ],
    serviceValue: "AI Automation & n8n",
  },
  {
    id: "auto-agent",
    category: "AI & Automation",
    name: "AI Agent Development",
    startingPrice: "₹14,999",
    billingNote: "Starting From • Indicative",
    description:
      "Intelligent AI assistants for enquiry triage, document summarization, or internal knowledge support.",
    includes: [
      "Custom AI agent workflow in n8n / Python",
      "Structured prompt & guardrail engineering",
      "Integration with your knowledge base or APIs",
      "Human-in-the-loop review & testing",
    ],
    serviceValue: "AI Automation & n8n",
    highlighted: true,
  },
  {
    id: "auto-whatsapp",
    category: "AI & Automation",
    name: "WhatsApp Automation",
    startingPrice: "₹7,999",
    billingNote: "Starting From • Indicative",
    description:
      "Automated WhatsApp lead responses, booking alerts, and team notifications connected to your CRM.",
    includes: [
      "Automated enquiry acknowledgement & routing",
      "Google Sheets / CRM status synchronization",
      "Scheduled follow-up or reminder triggers",
      "Compliance-conscious template setup",
    ],
    serviceValue: "AI Automation & n8n",
  },

  // Python Development
  {
    id: "py-dev",
    category: "Python Development",
    name: "Python Development",
    startingPrice: "₹7,999",
    billingNote: "Starting From • Indicative",
    description:
      "Custom Python backend services, REST APIs, and specialized business utilities.",
    includes: [
      "Clean, modular Python codebase",
      "API integration or backend endpoint build",
      "Structured logging & exception handling",
      "Setup instructions & source handover",
    ],
    serviceValue: "Python Development",
  },
  {
    id: "py-custom-auto",
    category: "Python Development",
    name: "Custom Python Automation",
    startingPrice: "Custom Quote",
    billingNote: "Scoped to Requirements",
    description:
      "Tailored computer vision, YOLO/OpenCV pipelines, report generators, or batch processing tools.",
    includes: [
      "Custom ML/OpenCV or automation architecture",
      "Performance tuning & edge-case testing",
      "Automated file, database, or Excel outputs",
      "Deployment support & team training",
    ],
    serviceValue: "AI & Machine Learning Solutions",
  },
];

export const PRICING_CATEGORIES = [
  "Website Development",
  "Data Analytics",
  "AI & Automation",
  "Python Development",
] as const;
