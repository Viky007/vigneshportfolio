"use client";

import React, { useRef, useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  MessageCircle,
} from "lucide-react";
import {
  ANALYTICS_TOOL_PREFERENCES,
  CORE_SERVICE_OPTIONS,
  DATA_ANALYTICS_ENQUIRY_OPTIONS,
  isDataAnalyticsService,
  SERVICE_SELECT_OPTIONS,
} from "@/data/services";
import { getWhatsAppUrl } from "@/data/site";
import {
  buildEnquiryFingerprint,
  EnquiryErrors,
  submitEnquiryToSheets,
  validateEnquiry,
} from "@/lib/enquiry";
import {
  AnalyticsToolPreference,
  BudgetOption,
  ContactPreference,
  EnquiryPayload,
  TimelineOption,
} from "@/types";

const BUDGET_OPTIONS: BudgetOption[] = [
  "Below ₹5,000",
  "₹5,000–₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "Above ₹50,000",
  "Let's Discuss",
];

const TIMELINE_OPTIONS: TimelineOption[] = [
  "Urgent",
  "1–2 Weeks",
  "1 Month",
  "Flexible",
];

const CONTACT_PREFERENCES: ContactPreference[] = [
  "WhatsApp",
  "Email",
  "Phone",
];

interface EnquiryFormProps {
  defaultService?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export function EnquiryForm({
  defaultService = "",
  compact = false,
  onSuccess,
}: EnquiryFormProps) {
  const [form, setForm] = useState<EnquiryPayload>({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    selectedService: defaultService || SERVICE_SELECT_OPTIONS[0],
    preferredAnalyticsTool: "",
    projectDescription: "",
    budget: "Let's Discuss",
    timeline: "1–2 Weeks",
    contactPreference: "WhatsApp",
    website: "", // Honeypot
  });

  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const inFlightRef = useRef(false);
  const lastSubmittedFingerprintRef = useRef<string | null>(null);

  const showAnalyticsToolField = isDataAnalyticsService(form.selectedService);

  const updateField = <K extends keyof EnquiryPayload>(
    key: K,
    value: EnquiryPayload[K]
  ) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (
        key === "selectedService" &&
        !isDataAnalyticsService(String(value))
      ) {
        next.preferredAnalyticsTool = "";
      }
      return next;
    });
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitStatus.type !== "idle") {
      setSubmitStatus({ type: "idle", message: "" });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (inFlightRef.current || submitting) {
      return;
    }

    // Honeypot spam check: silently ignore automated bot submissions
    if (form.website && form.website.trim().length > 0) {
      setSubmitStatus({
        type: "success",
        message: "Thank you! Your enquiry has been received.",
      });
      return;
    }

    const validationErrors = validateEnquiry(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus({
        type: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    const fingerprint = buildEnquiryFingerprint(form);
    if (lastSubmittedFingerprintRef.current === fingerprint) {
      setSubmitStatus({
        type: "error",
        message:
          "This enquiry was already submitted. Please edit your details if you want to send a new request.",
      });
      return;
    }

    inFlightRef.current = true;
    setSubmitting(true);
    setSubmitStatus({ type: "idle", message: "" });

    try {
      await submitEnquiryToSheets(form);
      lastSubmittedFingerprintRef.current = fingerprint;
      setSubmitStatus({
        type: "success",
        message:
          "Your project enquiry has been saved! Vignesh will review your requirements and reach out shortly via your preferred contact method.",
      });
      setForm({
        fullName: "",
        companyName: "",
        email: "",
        phone: "",
        selectedService: defaultService || SERVICE_SELECT_OPTIONS[0],
        preferredAnalyticsTool: "",
        projectDescription: "",
        budget: "Let's Discuss",
        timeline: "1–2 Weeks",
        contactPreference: "WhatsApp",
        website: "",
      });
      setErrors({});
      onSuccess?.();
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong while submitting your enquiry. Please try again.";
      setSubmitStatus({
        type: "error",
        message,
      });
    } finally {
      inFlightRef.current = false;
      setSubmitting(false);
    }
  };

  const inputBase =
    "mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2";
  const normalBorder =
    "border-slate-300 focus:border-[#2563EB] focus:ring-[#2563EB]/20";
  const errorBorder =
    "border-red-500 focus:border-red-500 focus:ring-red-500/20";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field hidden from human users */}
      <div
        className="pointer-events-none absolute -left-[9999px] opacity-0"
        aria-hidden="true"
      >
        <label htmlFor="enquiry-website-field">Website</label>
        <input
          id="enquiry-website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      {submitStatus.type === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-semibold">Enquiry Submitted Successfully</p>
            <p className="text-emerald-800">{submitStatus.message}</p>
          </div>
        </div>
      )}

      {submitStatus.type === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-semibold">Submission Notice</p>
            <p className="text-red-800">{submitStatus.message}</p>
          </div>
        </div>
      )}

      <div
        className={`grid grid-cols-1 gap-4 ${
          compact ? "sm:grid-cols-2" : "md:grid-cols-2"
        }`}
      >
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Aarav Kumar"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={`${inputBase} ${
              errors.fullName ? errorBorder : normalBorder
            }`}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1 text-xs text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Business / Company Name */}
        <div>
          <label
            htmlFor="companyName"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Business / Company Name{" "}
            <span className="text-xs font-normal text-slate-500">
              (Optional)
            </span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            placeholder="e.g. Horizon Clinic or Startup Name"
            value={form.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
            aria-invalid={Boolean(errors.companyName)}
            className={`${inputBase} ${
              errors.companyName ? errorBorder : normalBorder
            }`}
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${inputBase} ${
              errors.email ? errorBorder : normalBorder
            }`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        {/* WhatsApp / Phone */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-[#0F172A]"
          >
            WhatsApp / Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={`${inputBase} ${
              errors.phone ? errorBorder : normalBorder
            }`}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {/* Service + Budget + Timeline */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="selectedService"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Select Service <span className="text-red-600">*</span>
          </label>
          <select
            id="selectedService"
            name="selectedService"
            required
            value={form.selectedService}
            onChange={(e) => updateField("selectedService", e.target.value)}
            aria-invalid={Boolean(errors.selectedService)}
            className={`${inputBase} ${
              errors.selectedService ? errorBorder : normalBorder
            }`}
          >
            <optgroup label="Core Services">
              {CORE_SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </optgroup>
            <optgroup label="Data Analytics & Business Intelligence">
              {DATA_ANALYTICS_ENQUIRY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </optgroup>
            <optgroup label="Custom">
              <option value="Multiple Services / Custom Solution">
                Multiple Services / Custom Solution
              </option>
            </optgroup>
          </select>
          {errors.selectedService && (
            <p className="mt-1 text-xs text-red-600">
              {errors.selectedService}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="budget"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Estimated Budget
          </label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={(e) =>
              updateField("budget", e.target.value as BudgetOption)
            }
            className={`${inputBase} ${normalBorder}`}
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="timeline"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Expected Timeline
          </label>
          <select
            id="timeline"
            name="timeline"
            value={form.timeline}
            onChange={(e) =>
              updateField("timeline", e.target.value as TimelineOption)
            }
            className={`${inputBase} ${normalBorder}`}
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Conditional Analytics Tool Preference Field */}
      {showAnalyticsToolField && (
        <div className="rounded-xl border border-blue-200 bg-[#DBEAFE]/35 p-4">
          <label
            htmlFor="preferredAnalyticsTool"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Which tools do you prefer?{" "}
            <span className="text-xs font-normal text-slate-500">
              (Optional)
            </span>
          </label>
          <select
            id="preferredAnalyticsTool"
            name="preferredAnalyticsTool"
            value={form.preferredAnalyticsTool || ""}
            onChange={(e) =>
              updateField(
                "preferredAnalyticsTool",
                e.target.value as AnalyticsToolPreference
              )
            }
            className={`${inputBase} ${normalBorder}`}
          >
            <option value="">Select preferred tool (optional)</option>
            {ANALYTICS_TOOL_PREFERENCES.map((tool) => (
              <option key={tool} value={tool}>
                {tool}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Preferred Contact Method */}
      <fieldset>
        <legend className="block text-sm font-medium text-[#0F172A]">
          Preferred Contact Method
        </legend>
        <div className="mt-2 grid grid-cols-3 gap-2.5">
          {CONTACT_PREFERENCES.map((method) => {
            const active = form.contactPreference === method;
            return (
              <label
                key={method}
                className={`flex cursor-pointer items-center justify-center rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-[#2563EB] bg-[#DBEAFE]/70 text-[#2563EB]"
                    : "border-slate-300 bg-white text-[#1E293B] hover:border-slate-400"
                }`}
              >
                <input
                  type="radio"
                  name="contactPreference"
                  value={method}
                  checked={active}
                  onChange={() => updateField("contactPreference", method)}
                  className="sr-only"
                />
                {method}
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Project Description */}
      <div>
        <label
          htmlFor="projectDescription"
          className="block text-sm font-medium text-[#0F172A]"
        >
          Project Description <span className="text-red-600">*</span>
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          required
          rows={compact ? 3 : 4}
          placeholder="Tell us about your goals, key features, datasets, or the workflow you want to automate..."
          value={form.projectDescription}
          onChange={(e) => updateField("projectDescription", e.target.value)}
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={
            errors.projectDescription ? "projectDescription-error" : undefined
          }
          className={`${inputBase} ${
            errors.projectDescription ? errorBorder : normalBorder
          }`}
        />
        {errors.projectDescription && (
          <p
            id="projectDescription-error"
            className="mt-1 text-xs text-red-600"
          >
            {errors.projectDescription}
          </p>
        )}
      </div>

      {/* Submit Actions */}
      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Project Enquiry
            </>
          )}
        </button>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-[#1E293B] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
        >
          <MessageCircle className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
          Prefer instant chat? WhatsApp directly
        </a>
      </div>
    </form>
  );
}
