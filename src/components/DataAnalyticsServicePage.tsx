"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  DATA_ANALYTICS_OFFERINGS,
  DATA_ANALYTICS_PROBLEMS,
  DATA_ANALYTICS_PROCESS,
  DATA_ANALYTICS_TOOLS,
  getServiceBySlug,
} from "@/data/services";
import { DATA_ANALYTICS_DEMO_PROJECTS } from "@/data/projects";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { ProjectItem } from "@/types";
import { AnalyticsToolIcon } from "@/components/AnalyticsToolIcon";
import { MotionReveal } from "@/components/MotionSection";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectDetailModal } from "@/components/ProjectDetailModal";
import { CtaBanner } from "@/components/CtaBanner";

function HeroDashboardGraphic() {
  return (
    <div
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-blue-950/5"
      aria-label="Business intelligence KPI dashboard preview"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#2563EB]">
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold text-[#0F172A]">
              Executive BI Overview
            </p>
            <p className="text-[11px] text-slate-500">
              Sample Visualization Blueprint
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#DBEAFE] px-2.5 py-1 text-[11px] font-semibold text-[#2563EB]">
          <TrendingUp className="h-3 w-3" aria-hidden="true" />
          Live KPIs
        </span>
      </div>

      {/* KPI Strip */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { label: "Data Accuracy", value: "99.4%", tag: "Cleaned" },
          { label: "Report Speed", value: "Automated", tag: "Scheduled" },
          { label: "BI Views", value: "Interactive", tag: "Power BI / Python" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-100 bg-slate-50/80 p-3"
          >
            <p className="text-[11px] font-medium text-slate-500">
              {kpi.label}
            </p>
            <p className="mt-1 text-sm font-extrabold text-[#0F172A] sm:text-base">
              {kpi.value}
            </p>
            <p className="mt-0.5 text-[10px] font-semibold text-[#2563EB]">
              {kpi.tag}
            </p>
          </div>
        ))}
      </div>

      {/* Bar + Trend SVG Chart */}
      <div className="mt-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4">
        <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-slate-600">
          <span>Performance &amp; Trend Breakdown</span>
          <span className="text-[#2563EB]">Sample Chart</span>
        </div>
        <svg
          viewBox="0 0 360 120"
          className="h-28 w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="10" y1="25" x2="350" y2="25" stroke="#E2E8F0" strokeDasharray="3 3" />
          <line x1="10" y1="60" x2="350" y2="60" stroke="#E2E8F0" strokeDasharray="3 3" />
          <line x1="10" y1="95" x2="350" y2="95" stroke="#CBD5E1" />

          {[
            { x: 26, h: 38, active: false },
            { x: 70, h: 52, active: false },
            { x: 114, h: 45, active: false },
            { x: 158, h: 66, active: true },
            { x: 202, h: 58, active: false },
            { x: 246, h: 78, active: true },
            { x: 290, h: 86, active: true },
          ].map((bar, idx) => (
            <rect
              key={idx}
              x={bar.x}
              y={95 - bar.h}
              width="26"
              height={bar.h}
              rx="5"
              fill={bar.active ? "#2563EB" : "#93C5FD"}
            />
          ))}

          <path
            d="M39 58 L83 44 L127 50 L171 31 L215 38 L259 20 L303 12"
            stroke="#0F172A"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            [39, 58],
            [83, 44],
            [127, 50],
            [171, 31],
            [215, 38],
            [259, 20],
            [303, 12],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="3.5"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

export function DataAnalyticsServicePage() {
  const service = getServiceBySlug("data-analytics");
  const { openEnquiryModal } = useEnquiryModal();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-slate-100 bg-white bg-subtle-grid py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#DBEAFE] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
                <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                Data Analytics &amp; Business Intelligence
              </span>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                Turn Your Data Into Business Intelligence.
              </h1>

              <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
                Make smarter decisions with data cleaning, analytics,
                interactive dashboards, and automated business reporting.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal("Data Analytics & Business Intelligence")
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#analytics-projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  View Demo Dashboards
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroDashboardGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-200 bg-white p-8 lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Service Overview
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                  Data Analytics &amp; Business Intelligence
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {service?.fullDescription}
                </p>
              </div>
              <div className="space-y-3 rounded-2xl bg-slate-50 p-6 lg:col-span-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
                  Key Outcomes
                </h3>
                {(service?.benefits ?? []).map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Problems We Solve */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Problems We Solve
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                From Scattered Spreadsheets to Clear Decision Intelligence
              </h2>
            </div>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DATA_ANALYTICS_PROBLEMS.map((item, idx) => (
              <MotionReveal key={item.problem} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#0F172A]">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#2563EB]">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {item.problem}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.solution}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10 Services Offered */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Services Offered
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                Comprehensive Analytics &amp; BI Capabilities
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Choose a focused engagement or combine data cleaning, dashboard
                design, and reporting automation.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DATA_ANALYTICS_OFFERINGS.map((offering, idx) => (
              <MotionReveal key={offering.number} delay={idx * 0.03}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#2563EB]/40">
                  <span className="font-mono text-xs font-bold text-[#2563EB]">
                    {offering.number}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
                    {offering.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {offering.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tools and Technologies */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Tools &amp; Technologies
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                Modern Analytics Stack
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Proven open-source Python libraries, relational SQL engines, and
                industry-standard BI tools.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {DATA_ANALYTICS_TOOLS.map((tool, idx) => (
              <MotionReveal key={tool.name} delay={idx * 0.03}>
                <div className="flex h-full flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-[#2563EB]/40 hover:shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#2563EB]">
                    <AnalyticsToolIcon
                      iconKey={tool.iconKey}
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3.5 text-sm font-bold text-[#0F172A]">
                    {tool.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{tool.role}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Project Examples & Portfolio */}
      <section id="analytics-projects" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Analytics Portfolio &amp; Demo Showcase
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                  Data Analytics Projects &amp; Sample Dashboards
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Explore our end-to-end Power BI &amp; SQL Zepto Sales &amp;
                  Influencer Impact Analysis alongside clearly labeled sample
                  demonstration projects.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                View Full Portfolio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DATA_ANALYTICS_DEMO_PROJECTS.map((project, idx) => (
              <MotionReveal key={project.slug} delay={idx * 0.04}>
                <ProjectCard
                  project={project}
                  onSelect={setSelectedProject}
                  ctaLabel={project.isDemo ? "View Demo Details" : "View Details"}
                />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Working Process */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Our Working Process
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                How We Deliver Data Intelligence
              </h2>
            </div>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {DATA_ANALYTICS_PROCESS.map((step, idx) => (
              <MotionReveal key={step.step} delay={idx * 0.04}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
                  <span className="font-mono text-xs font-bold text-[#2563EB]">
                    STEP {step.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#0F172A]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Ready to Turn Your Data Into Clear Decisions?"
        subtext="Tell us about your spreadsheets, SQL databases, or dashboard goals and we'll build a clean, automated analytics workflow."
        buttonText="Get a Quote for Data Analytics"
        preselectedService="Business Intelligence Dashboard"
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
