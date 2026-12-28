export const SITE_CONFIG = {
  brandName: "Vignesh P",
  fullBrandTitle: "Vignesh P – Technology & Automation Solutions",
  tagline: "Building Digital Solutions That Work.",
  positioning: "Independent Developer & AI Automation Specialist",
  description:
    "Vignesh P is a technology and automation-focused freelance agency helping small businesses, startups, clinics, and educational institutions grow with modern websites, AI solutions, and n8n workflow automation.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://vigneshp.dev",
  email: "vigneshvignesh88845@gmail.com",
  whatsappNumber: "+91 6380677863",
  whatsappDigits: "916380677863",
  whatsappPrefill:
    "Hello Vignesh, I visited your website and would like to discuss a technology or automation project for my business.",
  linkedinUrl: "https://www.linkedin.com/in/vignesh-p-08pazhanikumar/",
  githubUrl: "https://github.com/Viky007",
  appsScriptUrl: process.env.NEXT_PUBLIC_APPS_SCRIPT_URL || "",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || SITE_CONFIG.whatsappPrefill);
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${text}`;
}

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
] as const;

export const TARGET_AUDIENCES = [
  "Small businesses",
  "Startups",
  "Educational institutions",
  "Clinics & healthcare practices",
  "Entrepreneurs",
  "International clients",
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Customized Solutions",
    description:
      "Every website, AI model, and automation flow is tailored around your exact business operations, not one-size-fits-all templates.",
    iconName: "SlidersHorizontal" as const,
  },
  {
    title: "Affordable Development",
    description:
      "Transparent, milestone-based pricing built for growing businesses, startups, and institutions without agency bloat.",
    iconName: "BadgeIndianRupee" as const,
  },
  {
    title: "Modern Technologies",
    description:
      "Production-grade stacks including Next.js, React, TypeScript, Python, TensorFlow, PyTorch, YOLO, and n8n.",
    iconName: "Cpu" as const,
  },
  {
    title: "Clear Communication",
    description:
      "Direct access to your developer with regular progress demos, clean documentation, and zero technical jargon.",
    iconName: "MessageSquare" as const,
  },
  {
    title: "Reliable Support",
    description:
      "Post-launch monitoring, bug fixes, handover training, and ongoing enhancements so your systems keep delivering.",
    iconName: "ShieldCheck" as const,
  },
] as const;

export const WORK_PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Requirements",
    description:
      "We map your current workflow, business goals, pain points, and target users to define clear project outcomes.",
  },
  {
    step: "02",
    title: "Solution Architecture & Planning",
    description:
      "We design the architecture, select the right technology stack, and share a clear scope, timeline, and estimate.",
  },
  {
    step: "03",
    title: "Design & Development",
    description:
      "We build clean, responsive interfaces, scalable backends, AI pipelines, or automated workflows with regular check-ins.",
  },
  {
    step: "04",
    title: "Testing & Delivery",
    description:
      "Every feature is thoroughly tested across devices and edge cases before smooth deployment and team handover.",
  },
  {
    step: "05",
    title: "Support & Maintenance",
    description:
      "We provide ongoing monitoring, updates, and iterative improvements as your business scales.",
  },
] as const;
