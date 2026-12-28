"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  ChevronRight,
  Cpu,
  MessageSquare,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { FEATURED_PROJECTS, PROJECTS } from "@/data/projects";
import {
  TARGET_AUDIENCES,
  WHY_CHOOSE_US,
  WORK_PROCESS_STEPS,
} from "@/data/site";
import { ProjectItem } from "@/types";
import { HeroVisual } from "@/components/HeroVisual";
import { ServiceIcon } from "@/components/ServiceIcon";
import { MotionReveal } from "@/components/MotionSection";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectDetailModal } from "@/components/ProjectDetailModal";
import { CtaBanner } from "@/components/CtaBanner";

const WHY_ICON_MAP = {
  SlidersHorizontal,
  BadgeIndianRupee,
  Cpu,
  MessageSquare,
  ShieldCheck,
} as const;

const SERVICE_CTA_LABELS: Partial<Record<string, string>> = {
  "website-development": "View web services",
  "python-development": "Explore Python services",
  "data-analytics": "Explore analytics services",
};

export function HomeClient() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-white bg-subtle-grid">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[#DBEAFE]/70 px-3.5 py-1.5 text-xs font-semibold text-[#2563EB]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Freelance Developer &amp; AI Automation Specialist
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                Websites and AI Automation Built to Scale Your Business
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                I help businesses grow through modern websites, intelligent AI
                solutions, and powerful business automation.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8]"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  View Our Projects
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>

          {/* Target Audience Strip */}
          <div className="mt-14 border-t border-slate-200/80 pt-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Built for Modern Teams &amp; Organizations
            </p>
            <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-[#1E293B]">
              {TARGET_AUDIENCES.map((audience, idx) => (
                <li key={audience} className="inline-flex items-center gap-3">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-slate-300"
                    />
                  )}
                  <span>{audience}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                What We Do
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Focused Technology &amp; Automation Services
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                From high-converting web platforms to Python AI models and n8n
                workflow automation, every solution is engineered for measurable
                business impact.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => {
              const isDataAnalytics = service.slug === "data-analytics";
              return (
                <MotionReveal
                  key={service.slug}
                  delay={index * 0.05}
                  className={isDataAnalytics ? "md:col-span-2 lg:col-span-2" : ""}
                >
                  <article
                    className={`group flex h-full flex-col rounded-2xl border bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-lg hover:shadow-blue-950/5 ${
                      isDataAnalytics
                        ? "border-blue-200/80 bg-gradient-to-br from-white to-[#DBEAFE]/30"
                        : "border-slate-200"
                    }`}
                  >
                    <div
                      className={`flex flex-1 flex-col gap-6 ${
                        isDataAnalytics ? "sm:flex-row sm:items-center" : ""
                      }`}
                    >
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                            <ServiceIcon
                              name={service.iconName}
                              className="h-6 w-6"
                            />
                          </div>
                          {isDataAnalytics && (
                            <span className="rounded-full bg-[#DBEAFE] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                              BI &amp; Reporting
                            </span>
                          )}
                        </div>
                        <h3 className="mt-5 text-xl font-bold tracking-tight text-[#0F172A]">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                          {service.shortDescription}
                        </p>
                      </div>

                      {isDataAnalytics && (
                        <div
                          aria-hidden="true"
                          className="w-full shrink-0 rounded-xl border border-blue-100 bg-white p-4 shadow-xs sm:w-60"
                        >
                          <div className="flex items-center justify-between text-[11px] font-semibold text-[#0F172A]">
                            <span>BI Analytics Preview</span>
                            <span className="text-[#2563EB]">Power BI • Python</span>
                          </div>
                          <div className="mt-3 flex h-20 items-end justify-between gap-2 border-b border-slate-100 pb-2">
                            {[42, 68, 55, 84, 72, 95].map((height, i) => (
                              <div
                                key={i}
                                className={`w-full rounded-t-md transition-all duration-300 ${
                                  i % 2 === 1
                                    ? "bg-[#2563EB] group-hover:bg-[#1D4ED8]"
                                    : "bg-[#93C5FD]"
                                }`}
                                style={{ height: `${height}%` }}
                              />
                            ))}
                          </div>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {["Pandas", "SQL", "Excel", "Power BI"].map(
                              (tool) => (
                                <span
                                  key={tool}
                                  className="rounded bg-[#DBEAFE]/70 px-2 py-0.5 text-[10px] font-semibold text-[#0F172A]"
                                >
                                  {tool}
                                </span>
                              )
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                      >
                        {SERVICE_CTA_LABELS[service.slug] ?? "Learn More"}
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                      {isDataAnalytics && (
                        <span className="text-xs font-medium text-slate-500">
                          Dashboards • EDA • SQL • Automation
                        </span>
                      )}
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Why Choose Us
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Built for Clarity, Reliability &amp; Long-Term Value
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                We combine direct engineering expertise with clear communication
                so your project launches smoothly and stays dependable.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = WHY_ICON_MAP[item.iconName];
              return (
                <MotionReveal key={item.title} delay={idx * 0.05}>
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#2563EB]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Selected Work
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                  Featured Projects
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Real solutions delivered across web development, computer
                  vision, and workflow automation.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                Explore All {PROJECTS.length} Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FEATURED_PROJECTS.map((project, index) => (
              <MotionReveal key={project.slug} delay={index * 0.06}>
                <ProjectCard
                  project={project}
                  onSelect={setSelectedProject}
                  ctaLabel="View Project"
                />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                How We Work
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                A Structured Five-Step Delivery Process
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Every engagement follows a transparent roadmap from discovery to
                long-term maintenance.
              </p>
            </div>
          </MotionReveal>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 right-8 top-9 z-0 hidden h-px bg-blue-200 lg:block"
            />
            <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
              {WORK_PROCESS_STEPS.map((item, idx) => (
                <MotionReveal key={item.step} delay={idx * 0.05}>
                  <div className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
                    <span className="inline-flex w-fit items-center rounded-full bg-[#DBEAFE] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#1D4ED8]">
                      STEP {item.step}
                    </span>
                    <h3 className="mt-4 text-base font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                    {idx < WORK_PROCESS_STEPS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-[22px] top-9 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 bg-white text-[#2563EB] lg:flex"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
