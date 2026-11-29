"use client";

import React, { useMemo, useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";
import { ProjectCategory, ProjectItem } from "@/types";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectDetailModal } from "@/components/ProjectDetailModal";
import { MotionReveal } from "@/components/MotionSection";
import { CtaBanner } from "@/components/CtaBanner";

export function ProjectsClient() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <section className="border-b border-slate-100 bg-white bg-subtle-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#DBEAFE] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
              Portfolio
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Projects Built for Real-World Impact
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Explore websites, computer vision applications, Python utilities,
              and automation systems engineered for brands, clinics, and
              educational institutions.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "border border-slate-200 bg-white text-[#1E293B] hover:border-[#2563EB] hover:text-[#2563EB]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <MotionReveal key={project.slug} delay={idx * 0.04}>
                <ProjectCard
                  project={project}
                  onSelect={setSelectedProject}
                  ctaLabel="View Details"
                />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Want to Build a Similar Solution?"
        subtext="Share your requirements and we'll propose the best architecture, timeline, and budget for your project."
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
