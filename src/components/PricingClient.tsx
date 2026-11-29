"use client";

import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { PRICING_CATEGORIES, PRICING_TIERS } from "@/data/pricing";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { MotionReveal } from "@/components/MotionSection";
import { CtaBanner } from "@/components/CtaBanner";

export function PricingClient() {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <>
      <section className="border-b border-slate-100 bg-white bg-subtle-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#DBEAFE] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
              Transparent Pricing
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Flexible, Requirement-Based Pricing
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Start with clear baseline estimates across Web Development, AI
              Automation, and Python &amp; Data solutions. Every quote is
              tailored to your exact scope.
            </p>
          </div>

          {/* Pricing Disclaimer */}
          <div className="mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-blue-200 bg-[#DBEAFE]/50 p-4 text-sm text-[#1E293B]">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
              aria-hidden="true"
            />
            <p>
              <strong>Note on Pricing:</strong> Listed amounts are indicative{" "}
              <em>&ldquo;Starting From&rdquo;</em> estimates and are not fixed
              final rates. Final pricing depends on project complexity,
              integrations, and delivery timeline.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Categories */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {PRICING_CATEGORIES.map((category) => {
            const tiers = PRICING_TIERS.filter((t) => t.category === category);
            return (
              <div key={category}>
                <MotionReveal>
                  <div className="mb-8 flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
                    <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                      {category}
                    </h2>
                    <span className="text-xs font-medium text-slate-500">
                      Custom scopes available for international &amp; enterprise
                      clients
                    </span>
                  </div>
                </MotionReveal>

                <div
                  className={`grid grid-cols-1 gap-6 ${
                    tiers.length === 4
                      ? "md:grid-cols-2 lg:grid-cols-4"
                      : tiers.length === 2
                        ? "md:grid-cols-2"
                        : "md:grid-cols-3"
                  }`}
                >
                  {tiers.map((tier, idx) => (
                    <MotionReveal key={tier.id} delay={idx * 0.05}>
                      <div
                        className={`flex h-full flex-col rounded-2xl border p-7 transition-all ${
                          tier.highlighted
                            ? "border-[#2563EB] bg-white shadow-lg shadow-blue-950/5 ring-1 ring-[#2563EB]/20"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-lg font-bold text-[#0F172A]">
                            {tier.name}
                          </h3>
                          {tier.highlighted && (
                            <span className="rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                              Popular
                            </span>
                          )}
                        </div>

                        <div className="mt-4 border-b border-slate-100 pb-5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            {tier.billingNote}
                          </p>
                          <p className="mt-1 text-3xl font-extrabold tracking-tight text-[#0F172A]">
                            {tier.startingPrice}
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                            {tier.description}
                          </p>
                        </div>

                        <ul className="mt-5 flex-1 space-y-2.5">
                          {tier.includes.map((item) => (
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

                        <div className="mt-7 pt-2">
                          <button
                            type="button"
                            onClick={() => openEnquiryModal(tier.serviceValue)}
                            className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
                              tier.highlighted
                                ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                                : "border border-slate-300 bg-white text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB]"
                            }`}
                          >
                            {tier.ctaLabel || "Get Custom Quote"}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </MotionReveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner
        heading="Need a Tailored Package or Retainer?"
        subtext="Tell us your goals and timeline, and we will prepare a transparent custom estimate with zero hidden fees."
        buttonText="Get Custom Quote"
      />
    </>
  );
}
