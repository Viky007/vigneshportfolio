import Link from "next/link";
import { Mail, MessageCircle, Github, Linkedin } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG, getWhatsAppUrl } from "@/data/site";
import { SERVICES } from "@/data/services";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4.5 6.5L10.5 18L14 11.2"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 11.2L16.5 6.5H19.5"
                    stroke="#DBEAFE"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="19.5" cy="6.5" r="1.75" fill="#DBEAFE" />
                </svg>
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-base font-bold tracking-tight text-white">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="text-[11px] font-medium tracking-wide text-slate-400">
                  Technology &amp; Automation Solutions
                </span>
              </span>
            </Link>
            <p className="text-sm font-medium text-[#DBEAFE]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.positioning}. Helping startups, clinics, institutes,
              and businesses automate workflows and scale online.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <span className="break-all">{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp: {SITE_CONFIG.whatsappNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Linkedin
                    className="h-4 w-4 shrink-0 text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span>LinkedIn Profile</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Github
                    className="h-4 w-4 shrink-0 text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span>GitHub (@Viky007)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {currentYear} {SITE_CONFIG.fullBrandTitle}. All rights
            reserved.
          </p>
          <p>Serving small businesses, startups, clinics &amp; international clients.</p>
        </div>
      </div>
    </footer>
  );
}
