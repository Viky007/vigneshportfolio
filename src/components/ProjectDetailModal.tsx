"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Info, Layers, X } from "lucide-react";
import { ProjectItem } from "@/types";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const CATEGORY_TO_SERVICE: Record<ProjectItem["category"], string> = {
  "Web Development": "Website Development",
  "AI & Machine Learning": "AI & Machine Learning Solutions",
  Automation: "AI Automation & n8n",
  "Python Development": "Python Development",
  "Data Analytics": "Data Analytics & Business Intelligence",
};

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const { openEnquiryModal } = useEnquiryModal();

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full bg-slate-100">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 cursor-pointer rounded-full bg-white/95 p-2 text-[#0F172A] shadow-md transition-colors hover:bg-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="rounded-full bg-[#0F172A]/90 px-3 py-1 text-xs font-semibold text-white">
              {project.category}
            </span>
            {project.isDemo && (
              <span className="rounded-full bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white">
                Demo Project
              </span>
            )}
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <h2
              id="project-modal-title"
              className="text-2xl font-bold tracking-tight text-[#0F172A]"
            >
              {project.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {project.fullDescription}
            </p>
          </div>

          {project.isDemo && (
            <div className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-[#DBEAFE]/50 p-3.5 text-xs text-[#1E293B]">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                aria-hidden="true"
              />
              <span>
                <strong>Demonstration Showcase:</strong> Built using sample
                datasets and sample visualizations to illustrate dashboard
                layout, cleaning logic, and reporting capabilities.
              </span>
            </div>
          )}

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Technology Stack
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-blue-100 bg-[#DBEAFE]/60 px-3 py-1 text-xs font-semibold text-[#1E293B]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Key Highlights
            </h3>
            <ul className="mt-2.5 space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              <Layers className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              Solution Architecture
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {project.architectureSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                Visit Live Website
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                View GitHub Repository
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-xs font-medium text-slate-500">
                {project.isDemo
                  ? "Sample demonstration dashboard & workflow"
                  : "Custom deployment / private system architecture"}
              </span>
            )}

            <button
              type="button"
              onClick={() => {
                const service = CATEGORY_TO_SERVICE[project.category];
                onClose();
                openEnquiryModal(service);
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Build Something Similar
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
