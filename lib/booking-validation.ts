import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  ALLOWED_ATTACHMENT_MIME_TYPES,
  BOOKING_STATUSES,
  DESIGN_TYPES,
  MAX_ATTACHMENT_SIZE_BYTES,
  PHOTOGRAPHY_TYPES,
  PREFERRED_CONTACT_METHODS,
  VIDEO_TYPES,
  type BookingServiceSlug,
  type BookingStatus,
  type BookingSubmissionPayload,
  type CustomerInfo,
  type GraphicDesignRequirements,
  type PhotographyRequirements,
  type VideographyRequirements,
} from "./booking-types";
import type { FieldErrors } from "./enquiries";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s\-()]{6,24}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function sanitizeText(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeFileName(name: string): string {
  const base = name.replace(/^.*[\\/]/, "");
  return base.replace(/[^a-zA-Z0-9._\-\s]/g, "_").slice(0, 120) || "reference-file";
}

export function isValidServiceSlug(value: unknown): value is BookingServiceSlug {
  return (
    value === "photography" ||
    value === "videography" ||
    value === "graphic-design"
  );
}

export function isValidBookingStatus(value: unknown): value is BookingStatus {
  return (
    typeof value === "string" &&
    (BOOKING_STATUSES as readonly string[]).includes(value)
  );
}

export function validateCustomerStep(customer: CustomerInfo): FieldErrors {
  const errors: FieldErrors = {};

  if (!customer.fullName || customer.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!customer.email || !EMAIL_REGEX.test(customer.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!customer.phone || !PHONE_REGEX.test(customer.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (
    !customer.preferredContactMethod ||
    !(PREFERRED_CONTACT_METHODS as readonly string[]).includes(
      customer.preferredContactMethod
    )
  ) {
    errors.preferredContactMethod = "Please choose your preferred contact method.";
  }
  if (!customer.country || customer.country.trim().length < 2) {
    errors.country = "Please enter your country.";
  }
  if (!customer.city || customer.city.trim().length < 2) {
    errors.city = "Please enter your city.";
  }

  return errors;
}

export function validateRequirementsStep(
  service: BookingServiceSlug | "",
  requirements: Record<string, string>
): FieldErrors {
  const errors: FieldErrors = {};

  if (!isValidServiceSlug(service)) {
    errors.service = "Please select a primary service first.";
    return errors;
  }

  if (service === "photography") {
    const req = requirements as unknown as PhotographyRequirements;
    if (
      !req.photographyType ||
      !(PHOTOGRAPHY_TYPES as readonly string[]).includes(req.photographyType)
    ) {
      errors.photographyType = "Please select a photography type.";
    }
    if (!req.preferredDate || !DATE_REGEX.test(req.preferredDate)) {
      errors.preferredDate = "Please select a preferred shoot date.";
    }
    if (req.alternativeDate && !DATE_REGEX.test(req.alternativeDate)) {
      errors.alternativeDate = "Please enter a valid alternative date.";
    }
    if (!req.preferredStartTime || req.preferredStartTime.trim().length < 4) {
      errors.preferredStartTime = "Please select a preferred start time.";
    }
    if (!req.location || req.location.trim().length < 2) {
      errors.location = "Please enter the event or shoot location.";
    }
    if (!req.estimatedDuration || req.estimatedDuration.trim().length < 2) {
      errors.estimatedDuration = "Please select an estimated duration.";
    }
    if (!req.requirements || req.requirements.trim().length < 10) {
      errors.requirements =
        "Please describe your photography requirements (at least 10 characters).";
    }
    if (!req.estimatedBudget || req.estimatedBudget.trim().length < 2) {
      errors.estimatedBudget = "Please select an estimated budget range.";
    }
  } else if (service === "videography") {
    const req = requirements as unknown as VideographyRequirements;
    if (
      !req.videoType ||
      !(VIDEO_TYPES as readonly string[]).includes(req.videoType)
    ) {
      errors.videoType = "Please select a video type.";
    }
    if (!req.preferredDate || !DATE_REGEX.test(req.preferredDate)) {
      errors.preferredDate = "Please select a preferred filming date.";
    }
    if (req.alternativeDate && !DATE_REGEX.test(req.alternativeDate)) {
      errors.alternativeDate = "Please enter a valid alternative date.";
    }
    if (!req.location || req.location.trim().length < 2) {
      errors.location = "Please enter the event or production location.";
    }
    if (!req.expectedVideoDuration || req.expectedVideoDuration.trim().length < 2) {
      errors.expectedVideoDuration = "Please select the expected video duration.";
    }
    if (!req.requirements || req.requirements.trim().length < 10) {
      errors.requirements =
        "Please describe your production requirements (at least 10 characters).";
    }
    if (!req.estimatedBudget || req.estimatedBudget.trim().length < 2) {
      errors.estimatedBudget = "Please select an estimated budget range.";
    }
  } else if (service === "graphic-design") {
    const req = requirements as unknown as GraphicDesignRequirements;
    if (
      !req.designType ||
      !(DESIGN_TYPES as readonly string[]).includes(req.designType)
    ) {
      errors.designType = "Please select a graphic design type.";
    }
    if (!req.projectDescription || req.projectDescription.trim().length < 10) {
      errors.projectDescription =
        "Please describe your design project (at least 10 characters).";
    }
    if (
      !req.preferredDeliveryDate ||
      !DATE_REGEX.test(req.preferredDeliveryDate)
    ) {
      errors.preferredDeliveryDate = "Please select a preferred delivery date.";
    }
    if (!req.numberOfDesignItems || req.numberOfDesignItems.trim().length < 1) {
      errors.numberOfDesignItems = "Please specify the number of design items.";
    }
    if (
      req.hasExistingBrandIdentity !== "Yes" &&
      req.hasExistingBrandIdentity !== "No"
    ) {
      errors.hasExistingBrandIdentity =
        "Please indicate whether you have an existing brand identity.";
    }
    if (req.hasReferenceImages !== "Yes" && req.hasReferenceImages !== "No") {
      errors.hasReferenceImages =
        "Please indicate whether you have reference images.";
    }
    if (!req.estimatedBudget || req.estimatedBudget.trim().length < 2) {
      errors.estimatedBudget = "Please select an estimated budget range.";
    }
  }

  return errors;
}

export function validateAttachment(
  fileName: string,
  mimeType: string,
  sizeBytes: number
): string | null {
  if (sizeBytes <= 0) {
    return "The uploaded file appears to be empty.";
  }
  if (sizeBytes > MAX_ATTACHMENT_SIZE_BYTES) {
    return "Reference file must be 5 MB or smaller.";
  }
  const lowerName = fileName.toLowerCase();
  const hasAllowedExt = ALLOWED_ATTACHMENT_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext)
  );
  if (!hasAllowedExt || (mimeType && !ALLOWED_ATTACHMENT_MIME_TYPES.has(mimeType))) {
    return "Allowed file types: PDF, JPG, PNG, WEBP, DOC, or DOCX.";
  }
  return null;
}

export function validateFullBooking(
  payload: BookingSubmissionPayload
): FieldErrors {
  const errors: FieldErrors = {};

  if (!isValidServiceSlug(payload.service)) {
    errors.service = "Please select a valid service.";
  }

  Object.assign(errors, validateCustomerStep(payload.customer));
  if (isValidServiceSlug(payload.service)) {
    Object.assign(
      errors,
      validateRequirementsStep(
        payload.service,
        payload.requirements as unknown as Record<string, string>
      )
    );
  }

  if (!payload.confirmAccuracy) {
    errors.confirmAccuracy =
      "Please confirm that the information provided is accurate.";
  }
  if (!payload.acceptPrivacy) {
    errors.acceptPrivacy =
      "Please accept the privacy notice before submitting your enquiry.";
  }

  return errors;
}

export function sanitizeRequirements(
  service: BookingServiceSlug,
  raw: Record<string, unknown>
): Record<string, string> {
  if (service === "photography") {
    return {
      photographyType: sanitizeText(raw.photographyType, 80),
      preferredDate: sanitizeText(raw.preferredDate, 20),
      alternativeDate: sanitizeText(raw.alternativeDate, 20),
      preferredStartTime: sanitizeText(raw.preferredStartTime, 20),
      location: sanitizeText(raw.location, 240),
      estimatedDuration: sanitizeText(raw.estimatedDuration, 80),
      numberOfPeople: sanitizeText(raw.numberOfPeople, 40),
      requirements: sanitizeText(raw.requirements, 3000),
      estimatedBudget: sanitizeText(raw.estimatedBudget, 80),
      additionalNotes: sanitizeText(raw.additionalNotes, 2000),
    };
  }

  if (service === "videography") {
    return {
      videoType: sanitizeText(raw.videoType, 80),
      preferredDate: sanitizeText(raw.preferredDate, 20),
      alternativeDate: sanitizeText(raw.alternativeDate, 20),
      location: sanitizeText(raw.location, 240),
      expectedVideoDuration: sanitizeText(raw.expectedVideoDuration, 80),
      requirements: sanitizeText(raw.requirements, 3000),
      estimatedBudget: sanitizeText(raw.estimatedBudget, 80),
      additionalNotes: sanitizeText(raw.additionalNotes, 2000),
    };
  }

  return {
    designType: sanitizeText(raw.designType, 80),
    projectDescription: sanitizeText(raw.projectDescription, 3000),
    preferredDeliveryDate: sanitizeText(raw.preferredDeliveryDate, 20),
    numberOfDesignItems: sanitizeText(raw.numberOfDesignItems, 60),
    hasExistingBrandIdentity: sanitizeText(raw.hasExistingBrandIdentity, 10),
    hasReferenceImages: sanitizeText(raw.hasReferenceImages, 10),
    estimatedBudget: sanitizeText(raw.estimatedBudget, 80),
    additionalNotes: sanitizeText(raw.additionalNotes, 2000),
  };
}
