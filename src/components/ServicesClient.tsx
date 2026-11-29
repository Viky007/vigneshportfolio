"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/services";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { ServiceIcon } from "@/components/ServiceIcon";
import { MotionReveal } from "@/components/MotionSection";
import { CtaBanner } from "@/components/CtaBanner";

export function ServicesClient() {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <>
      {/* Header */}
      <section className="border-b border-slate-100 bg-white bg-subtle-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#DBEAFE] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
              Our Services
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              End-to-End Digital, AI &amp; Automation Solutions
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Every service is engineered to solve real business problems—from
              polished websites to custom Python, computer vision, and n8n
              workflows.
            </p>
          </div>

          {/* Quick Jump Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {SERVICES.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#1E293B] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services List */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => (
            <MotionReveal key={service.slug} delay={index * 0.04}>
              <article
                id={service.slug}
                className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10"
              >
                <div className="flex flex-col justify-between gap-6 border-b border-slate-100 pb-8 lg:flex-row lg:items-start">
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#2563EB]">
                        <ServiceIcon
                          name={service.iconName}
                          className="h-6 w-6"
                        />
                      </div>
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#2563EB]">
                          SERVICE 0{index + 1}
                        </span>
                        <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-4 text-base leading-relaxed text-slate-600">
                      {service.fullDescription}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openEnquiryModal(service.title)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
                    >
                      Get a Quote
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      {service.slug === "data-analytics"
                        ? "Explore Analytics & Demo Projects"
                        : "Dedicated Page"}
                    </Link>
                  </div>
                </div>

                {/* Features / Benefits / Use Cases */}
                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                      Key Features
                    </h3>
                    <ul className="mt-3.5 space-y-2.5">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                      Business Benefits
                    </h3>
                    <ul className="mt-3.5 space-y-2.5">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                        >
                          <Sparkles
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                      Example Use Cases
                    </h3>
                    <ul className="mt-3.5 space-y-2.5">
                      {service.useCases.map((useCase) => (
                        <li
                          key={useCase}
                          className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm text-[#1E293B]"
                        >
                          {useCase}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Technologies */}
                <div className="mt-8 border-t border-slate-100 pt-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Technologies Used
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-[#DBEAFE]/65 px-3 py-1.5 text-xs font-semibold text-[#0F172A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
