"use client";

import {
  Mail,
  MessageCircle,
  Linkedin,
  Github,
  Clock,
  Globe2,
  ArrowUpRight,
} from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { MotionReveal } from "@/components/MotionSection";

export function ContactClient() {
  return (
    <>
      <section className="border-b border-slate-100 bg-white bg-subtle-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#DBEAFE] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
              Contact &amp; Enquiries
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Let&apos;s Discuss Your Project
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Reach out directly via WhatsApp, email, or submit a detailed
              business enquiry below. We work with clients across India and
              internationally.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Direct Contact Channels */}
            <div className="space-y-6 lg:col-span-5">
              <MotionReveal>
                <div className="rounded-2xl border border-slate-200 bg-white p-7">
                  <h2 className="text-xl font-bold text-[#0F172A]">
                    Direct Contact Channels
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Prefer a quick conversation before filling out the full
                    brief? Message us directly on WhatsApp or send an email.
                  </p>

                  <div className="mt-6 space-y-4">
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-blue-200 bg-[#DBEAFE]/55 p-4 transition-colors hover:bg-[#DBEAFE]"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                          <MessageCircle className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                            WhatsApp Chat
                          </p>
                          <p className="text-sm font-bold text-[#0F172A]">
                            {SITE_CONFIG.whatsappNumber}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#2563EB]"
                        aria-hidden="true"
                      />
                    </a>

                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#2563EB]"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0F172A]">
                          <Mail className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Email
                          </p>
                          <p className="truncate text-sm font-bold text-[#0F172A]">
                            {SITE_CONFIG.email}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-slate-500"
                        aria-hidden="true"
                      />
                    </a>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp Now
                    </a>
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        "Project Enquiry – Vignesh P"
                      )}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send Email
                    </a>
                  </div>
                </div>
              </MotionReveal>

              {/* Social Links & Availability */}
              <MotionReveal delay={0.06}>
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7 space-y-5">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                      Social &amp; Developer Profiles
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <a
                        href={SITE_CONFIG.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Linkedin
                            className="h-4 w-4 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          LinkedIn
                        </span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={SITE_CONFIG.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Github
                            className="h-4 w-4 text-[#0F172A]"
                            aria-hidden="true"
                          />
                          GitHub
                        </span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="space-y-2.5 border-t border-slate-200 pt-5 text-sm text-slate-600">
                    <div className="flex items-center gap-2.5">
                      <Clock
                        className="h-4 w-4 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>Typical response time: within 24 business hours</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Globe2
                        className="h-4 w-4 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>
                        Available for clients in India &amp; international
                        timezones
                      </span>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            </div>

            {/* Right Column: Business Enquiry Form */}
            <div id="enquiry" className="lg:col-span-7">
              <MotionReveal delay={0.05}>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                  <div className="mb-6 border-b border-slate-100 pb-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                      Business Enquiry Form
                    </span>
                    <h2 className="mt-1 text-2xl font-bold text-[#0F172A]">
                      Start Your Project Enquiry
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Every enquiry is logged directly into our client tracker
                      so nothing gets missed.
                    </p>
                  </div>

                  <EnquiryForm />
                </div>
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
