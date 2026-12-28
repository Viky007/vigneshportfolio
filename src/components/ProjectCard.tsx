"use client";

import Image from "next/image";
import { ArrowUpRight, Eye } from "lucide-react";
import { ProjectItem } from "@/types";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  ctaLabel?: string;
}

export function ProjectCard({
  project,
  onSelect,
  ctaLabel = "View Details",
}: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-lg hover:shadow-blue-950/5">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/60 bg-white/95 px-3 py-1 text-xs font-semibold text-[#0F172A] shadow-xs backdrop-blur-xs">
            {project.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-[#DBEAFE]/60 px-2.5 py-1 text-xs font-medium text-[#1E293B]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            {ctaLabel}
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition-colors hover:text-[#2563EB]"
            >
              Live Site
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {!project.liveUrl && project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition-colors hover:text-[#2563EB]"
            >
              GitHub Repo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {!project.liveUrl && !project.repoUrl && (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500"
            >
              Live Site Unavailable
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
