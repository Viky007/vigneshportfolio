import type { Metadata } from "next";
import { ProjectsClient } from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Vignesh P's portfolio across Web Development, AI & Machine Learning, Automation, and Python Development.",
  openGraph: {
    title: "Projects | Vignesh P – Technology & Automation Solutions",
    description:
      "Featured builds including JanmaKidswear, Sri Ganesh Acupuncture Clinic, Real-Time Sign Language Translator, YOLO Animal Detection, Face Recognition Attendance, and VoiceDesk.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
