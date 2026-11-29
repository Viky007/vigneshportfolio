import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Target, Code2, Layers } from "lucide-react";
import {
  AGENCY_TIMELINE,
  ALL_CORE_TECHNOLOGIES,
  SKILL_GROUPS,
} from "@/data/about";
import { TARGET_AUDIENCES } from "@/data/site";
import { MotionReveal } from "@/components/MotionSection";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Vignesh P – Technology & Automation Solutions, our mission, vision, engineering timeline, and core stack spanning React, Python, AI/ML, Computer Vision, and n8n.",
  openGraph: {
    title: "About Vignesh P – Technology & Automation Solutions",
    description:
      "Technology Meets Creativity. Discover our mission, vision, and technical expertise.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="border-b border-slate-100 bg-white bg-subtle-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#DBEAFE] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
              About Vignesh P
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Technology Meets Creativity.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Vignesh P is a technology and automation-focused freelance
              business dedicated to helping businesses simplify their operations
              and establish a strong digital presence.
            </p>
          </div>
        </div>
      </section>

      {/* About, Mission, Vision */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-5">
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#2563EB]">
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-[#0F172A]">
                  About the Business
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Positioned as a Freelance Developer &amp; AI Automation
                  Specialist, Vignesh P partners directly with small businesses,
                  startups, clinics, educational institutions, entrepreneurs, and
                  international clients. Instead of bloated teams and slow
                  handoffs, you work directly with the engineer designing and
                  shipping your digital systems.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {TARGET_AUDIENCES.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-[#1E293B]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </MotionReveal>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
              <MotionReveal delay={0.05}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-[#0F172A]">
                    Our Mission
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    To make modern web platforms, applied AI, and workflow
                    automation accessible and practical for growing
                    organizations—turning manual bottlenecks into reliable
                    digital systems that work every day.
                  </p>
                </div>
              </MotionReveal>

              <MotionReveal delay={0.1}>
                <div className="h-full rounded-2xl border border-slate-200 bg-[#0F172A] p-8 text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-white">
                    Our Vision
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    To become a trusted technology partner for ambitious
                    businesses in India and worldwide—bridging thoughtful user
                    design with intelligent automation and clean software
                    engineering.
                  </p>
                </div>
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Capability Timeline */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Engineering Journey
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                How Our Technical Expertise Evolved
              </h2>
            </div>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {AGENCY_TIMELINE.map((item, idx) => (
              <MotionReveal key={item.phase} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
                  <span className="inline-flex w-fit rounded-full bg-[#DBEAFE] px-3 py-1 font-mono text-xs font-semibold text-[#2563EB]">
                    0{idx + 1} · {item.phase}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Visualization & Tech Stack */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Technical Expertise
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                  Technologies &amp; Tools We Build With
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  A full-spectrum stack spanning frontend web engineering, deep
                  learning computer vision, and automated data workflows.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                See Stack in Action
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          {/* Complete Core Technologies Tag Cloud */}
          <MotionReveal delay={0.05}>
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Layers className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Core Technology Stack
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {ALL_CORE_TECHNOLOGIES.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-blue-100 bg-[#DBEAFE]/55 px-4 py-2 text-sm font-semibold text-[#0F172A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </MotionReveal>

          {/* Skill Proficiency Visualization */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <MotionReveal key={group.category} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
                  <h3 className="text-lg font-bold text-[#0F172A]">
                    {group.category}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    {group.description}
                  </p>

                  <div className="mt-6 space-y-4">
                    {group.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold text-[#0F172A]">
                            {skill.name}
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            {skill.focus}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-[#2563EB]"
                            style={{ width: `${skill.proficiency}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
