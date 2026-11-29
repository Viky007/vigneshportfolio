"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

interface CtaBannerProps {
  heading?: string;
  subtext?: string;
  buttonText?: string;
  preselectedService?: string;
}

export function CtaBanner({
  heading = "Have an Idea? Let's Build It Together.",
  subtext = "Whether you need a high-converting website, an AI computer vision solution, or automated business workflows, let's map out the cleanest path forward.",
  buttonText = "Start Your Project",
  preselectedService,
}: CtaBannerProps) {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0F172A] px-6 py-12 text-center shadow-xl sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#2563EB]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[#DBEAFE]/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {subtext}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openEnquiryModal(preselectedService)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] sm:w-auto"
              >
                {buttonText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center rounded-xl border border-slate-700 bg-slate-800/60 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-slate-500 hover:bg-slate-800 sm:w-auto"
              >
                Contact Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
