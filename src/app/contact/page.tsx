import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Vignesh P via WhatsApp (+91 6380677863), email (vigneshvignesh88845@gmail.com), or submit a project enquiry.",
  openGraph: {
    title: "Contact | Vignesh P – Technology & Automation Solutions",
    description:
      "Start a project or automation enquiry with Vignesh P. Connect via WhatsApp, email, LinkedIn, or our enquiry form.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
