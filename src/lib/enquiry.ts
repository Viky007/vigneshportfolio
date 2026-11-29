import { isDataAnalyticsService } from "@/data/services";
import { EnquiryApiResponse, EnquiryPayload } from "@/types";

export type EnquiryErrors = Partial<Record<keyof EnquiryPayload, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_REGEX = /^[+\d][\d\s\-().]{6,19}$/;

export function validateEnquiry(payload: EnquiryPayload): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!payload.fullName.trim() || payload.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  } else if (payload.fullName.trim().length > 120) {
    errors.fullName = "Full name must be under 120 characters.";
  }

  if (payload.companyName.trim().length > 150) {
    errors.companyName = "Company name must be under 150 characters.";
  }

  const email = payload.email.trim();
  if (!email) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = "Please enter a valid email address.";
  }

  const phone = payload.phone.trim();
  const digitsOnly = phone.replace(/\D/g, "");
  if (!phone) {
    errors.phone = "WhatsApp or phone number is required.";
  } else if (
    !PHONE_ALLOWED_REGEX.test(phone) ||
    digitsOnly.length < 7 ||
    digitsOnly.length > 15
  ) {
    errors.phone =
      "Please enter a valid phone or WhatsApp number (7–15 digits, optional + country code).";
  }

  if (!payload.selectedService.trim()) {
    errors.selectedService = "Please select the service you need.";
  }

  const description = payload.projectDescription.trim();
  if (!description) {
    errors.projectDescription = "Please describe your project requirements.";
  } else if (description.length < 15) {
    errors.projectDescription =
      "Please add a bit more detail (at least 15 characters) so we can prepare an accurate response.";
  } else if (description.length > 3000) {
    errors.projectDescription = "Project description must be under 3000 characters.";
  }

  return errors;
}

/**
 * Generates a lightweight fingerprint of an enquiry submission to block
 * accidental rapid duplicate submissions of identical payloads.
 */
export function buildEnquiryFingerprint(payload: EnquiryPayload): string {
  return [
    payload.email.trim().toLowerCase(),
    payload.phone.replace(/\D/g, ""),
    payload.selectedService.trim(),
    (payload.preferredAnalyticsTool || "").trim(),
    payload.projectDescription.trim().slice(0, 120).toLowerCase(),
  ].join("|");
}

/**
 * Sends the enquiry to the configured Google Apps Script Web App endpoint.
 * Uses `text/plain;charset=utf-8` so the browser performs a CORS-simple POST
 * without triggering an OPTIONS preflight (which Google Apps Script does not handle),
 * allowing us to read the actual JSON response returned by `doPost(e)`.
 */
export async function submitEnquiryToSheets(
  payload: EnquiryPayload
): Promise<EnquiryApiResponse> {
  const endpoint = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL?.trim();

  if (!endpoint) {
    throw new Error(
      "Enquiry endpoint is not configured yet. Please set NEXT_PUBLIC_APPS_SCRIPT_URL in your environment variables or reach out directly via WhatsApp or email."
    );
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(endpoint);
  } catch {
    throw new Error(
      "Invalid NEXT_PUBLIC_APPS_SCRIPT_URL configuration. Please check your environment settings."
    );
  }

  if (parsedUrl.protocol !== "https:") {
    throw new Error("Enquiry endpoint must use HTTPS.");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        fullName: payload.fullName.trim(),
        companyName: payload.companyName.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        selectedService: payload.selectedService.trim(),
        preferredAnalyticsTool: isDataAnalyticsService(payload.selectedService)
          ? (payload.preferredAnalyticsTool || "").trim()
          : "",
        projectDescription: payload.projectDescription.trim(),
        budget: payload.budget,
        timeline: payload.timeline,
        contactPreference: payload.contactPreference,
        website: payload.website || "",
      }),
      redirect: "follow",
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(
        `Server returned HTTP ${response.status}. Please try again or contact us on WhatsApp.`
      );
    }

    const rawText = await response.text();
    let data: EnquiryApiResponse;
    try {
      data = JSON.parse(rawText) as EnquiryApiResponse;
    } catch {
      throw new Error(
        "Unexpected response format from the enquiry server. Please verify the Google Apps Script deployment."
      );
    }

    if (data.status !== "success") {
      throw new Error(
        data.message || "Unable to save your enquiry. Please check your details and try again."
      );
    }

    return data;
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new Error(
        "The request timed out while saving your enquiry. Please try again or reach out on WhatsApp."
      );
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}
