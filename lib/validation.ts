import type { AvailabilityFormData, AvailabilityFormErrors } from "./types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+\-\s()]{7,15}$/;

export function validateAvailabilityForm(
  data: AvailabilityFormData
): AvailabilityFormErrors {
  const errors: AvailabilityFormErrors = {};

  if (!data.checkIn) {
    errors.checkIn = "יש לבחור תאריך הגעה.";
  }

  if (!data.checkOut) {
    errors.checkOut = "יש לבחור תאריך עזיבה.";
  } else if (data.checkIn) {
    const checkInDate = new Date(data.checkIn);
    const checkOutDate = new Date(data.checkOut);
    if (checkOutDate <= checkInDate) {
      errors.checkOut = "תאריך העזיבה חייב להיות אחרי תאריך ההגעה.";
    }
  }

  if (!data.guests || data.guests < 1 || data.guests > 30) {
    errors.guests = "מספר האורחים חייב להיות בין 1 ל-30.";
  }

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = "יש להזין שם מלא.";
  }

  if (!data.phone || !PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = "יש להזין מספר טלפון תקין.";
  }

  if (!data.email || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "יש להזין כתובת אימייל תקינה.";
  }

  return errors;
}

export function hasErrors(errors: AvailabilityFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export interface PackageFormData {
  checkIn: string;
  guests: number;
  fullName: string;
  phone: string;
  email: string;
}

export interface PackageFormErrors {
  checkIn?: string;
  guests?: string;
  fullName?: string;
  phone?: string;
  email?: string;
}

export function validatePackageForm(data: PackageFormData): PackageFormErrors {
  const errors: PackageFormErrors = {};

  if (!data.checkIn) {
    errors.checkIn = "יש לבחור תאריך הגעה.";
  }

  if (!data.guests || data.guests < 1 || data.guests > 30) {
    errors.guests = "מספר האורחים חייב להיות בין 1 ל-30.";
  }

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = "יש להזין שם מלא.";
  }

  if (!data.phone || !PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = "יש להזין מספר טלפון תקין.";
  }

  if (!data.email || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "יש להזין כתובת אימייל תקינה.";
  }

  return errors;
}
