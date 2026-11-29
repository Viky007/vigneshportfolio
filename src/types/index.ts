export type ServiceSlug =
  | "website-development"
  | "ai-machine-learning"
  | "ai-automation-n8n"
  | "python-development"
  | "data-analytics";

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  shortDescription: string;
  fullDescription: string;
  iconName: "Globe" | "BrainCircuit" | "Workflow" | "Terminal" | "BarChart3";
  features: string[];
  technologies: string[];
  benefits: string[];
  useCases: string[];
  deliverables: string[];
}

export type ProjectCategory =
  | "Web Development"
  | "AI & Machine Learning"
  | "Automation"
  | "Python Development"
  | "Data Analytics";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
  isDemo?: boolean;
  highlights: string[];
  architectureSummary: string;
  featured: boolean;
}

export interface PricingTier {
  id: string;
  category:
    | "Website Development"
    | "AI & Automation"
    | "Data Analytics"
    | "Python Development";
  name: string;
  startingPrice: string;
  billingNote: string;
  description: string;
  includes: string[];
  serviceValue: string;
  ctaLabel?: string;
  highlighted?: boolean;
}

export type BudgetOption =
  | "Below ₹5,000"
  | "₹5,000–₹10,000"
  | "₹10,000–₹25,000"
  | "₹25,000–₹50,000"
  | "Above ₹50,000"
  | "Let's Discuss";

export type TimelineOption = "Urgent" | "1–2 Weeks" | "1 Month" | "Flexible";

export type ContactPreference = "WhatsApp" | "Email" | "Phone";

export type AnalyticsToolPreference =
  | ""
  | "Excel"
  | "Power BI"
  | "Python"
  | "SQL"
  | "No Preference"
  | "Not Sure";

export interface EnquiryPayload {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  selectedService: string;
  preferredAnalyticsTool?: AnalyticsToolPreference;
  projectDescription: string;
  budget: BudgetOption;
  timeline: TimelineOption;
  contactPreference: ContactPreference;
  website?: string; // Honeypot field
}

export interface EnquiryApiResponse {
  status: "success" | "error";
  message: string;
  rowNumber?: number;
}
