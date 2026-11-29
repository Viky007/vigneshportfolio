"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { ServiceItem } from "@/types";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaBanner } from "@/components/CtaBanner";

export function ServiceDetailClient({ service }: { service: ServiceItem }) {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <>
      <section className="border-b border-slate-100 bg-white bg-subtle-grid py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#2563EB]">
                  <ServiceIcon name={service.iconName} className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-[#DBEAFE] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                  Service Details
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                {service.fullDescription}
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => openEnquiryModal(service.title)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-7 py-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
              >
                Get a Quote for {service.shortTitle}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h2 className="text-xl font-bold text-[#0F172A]">
                Key Features
              </h2>
              <ul className="mt-5 space-y-3">
                {service.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-sm text-[#1E293B] sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-8">
              <h2 className="text-xl font-bold text-[#0F172A]">
                Business Benefits
              </h2>
              <ul className="mt-5 space-y-3">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-sm text-[#1E293B] sm:text-base"
                  >
                    <Sparkles
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h2 className="text-xl font-bold text-[#0F172A]">
                Example Use Cases
              </h2>
              <ul className="mt-5 space-y-3">
                {service.useCases.map((useCase) => (
                  <li
                    key={useCase}
                    className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-[#1E293B]"
                  >
                    {useCase}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h2 className="text-xl font-bold text-[#0F172A]">
                Deliverables &amp; Stack
              </h2>
              <ul className="mt-5 space-y-2.5">
                {service.deliverables.map((item) => (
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
              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Technologies
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-[#DBEAFE]/70 px-3 py-1 text-xs font-semibold text-[#0F172A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        heading={`Ready to Start Your ${service.shortTitle} Project?`}
        buttonText="Get a Custom Quote"
        preselectedService={service.title}
      />
    </>
  );
}
