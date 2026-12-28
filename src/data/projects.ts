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
    title: "Janma Kidswear Website",
    category: "Web Development",
    shortDescription:
      "Website development for a sustainable kidswear brand focused on clean storytelling, product discovery, and mobile responsiveness.",
    fullDescription:
      "Designed and developed a modern, brand-aligned web presence for Janma Kidswear—highlighting sustainable fabrics, thoughtful childhood-first design, and effortless browsing across mobile and desktop devices.",
    technologies: ["React", "Next.js", "Tailwind CSS", "Responsive Design", "SEO"],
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
    title: "Sri Ganesh Acupuncture Clinic",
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
    slug: "unique-crafts",
    title: "Unique Crafts",
    category: "Web Development",
    shortDescription:
      "Full-stack bespoke gifting e-commerce storefront featuring custom Polaroids, bouquets, luxury hampers, wishlist, bag, and WhatsApp ordering.",
    fullDescription:
      "Designed and built an editorial gifting e-commerce platform for UNIQUE CRAFTS showcasing custom Spotify Polaroids, die-cast car and jhumka bouquets, and 14-compartment luxury hampers—complete with category filtering, search, persistent cart and wishlist, customer reviews, WhatsApp ordering, and a protected admin dashboard.",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "REST APIs", "E-Commerce"],
    image: "/images/projects/unique-crafts.svg",
    imageAlt: "Unique Crafts bespoke gifting storefront mockup preview",
    liveUrl: "https://uniquecrafts-one.vercel.app/",
    highlights: [
      "Editorial storefront with warm cream, terracotta, and serif typography crafted for luxury gifting",
      "Interactive catalog with category filters, search, sorting, wishlist, and persistent shopping bag",
      "Product detail modals supporting reviews, personalization notes, and direct WhatsApp ordering",
      "Protected admin portal (/admin) managing products, orders, jobs, and live backend telemetry",
    ],
    architectureSummary:
      "React SPA styled with Tailwind CSS and Framer Motion, deployed on Vercel and connected to a REST API backend for products, reviews, showcase slots, orders, and authenticated admin operations.",
    featured: false,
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
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const DATA_ANALYTICS_PROJECTS = PROJECTS.filter(
  (p) => p.category === "Data Analytics"
);
