/** Shared by the browser form and the API route. No imports, so tests can load it directly. */
export type LeadKind = "residential" | "commercial";
export const FIELDS = {
  residential: ["name", "phone", "email", "zip", "service", "propertyType", "bedrooms", "bathrooms", "frequency", "message"],
  commercial: ["name", "company", "phone", "email", "propertyType", "size", "frequency", "location", "message"],
} as const;

export const LABELS: Record<string, string> = {
  name: "Name", company: "Company", phone: "Phone", email: "Email", zip: "ZIP code", service: "Service", propertyType: "Property type",
  bedrooms: "Bedrooms", bathrooms: "Bathrooms", frequency: "How often", size: "Approximate size", location: "Property location", message: "Details",
};

export type Values = Record<string, string>;

// Control characters are stripped so a value can't break out of a log line, header or CRM note.
const tidy = (v: unknown, max: number, multiline: boolean) => (typeof v === "string" ? v.replace(multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");

export function toE164(phone: string) {
  const d = phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return /^[2-9]\d{9}$/.test(d) ? `+1${d}` : null;
}

export function validateLead(kind: LeadKind, raw: Record<string, unknown>): { values: Values; errors: Values } {
  const values: Values = {}, errors: Values = {};
  for (const f of FIELDS[kind]) values[f] = tidy(raw[f], f === "message" ? 2000 : 160, f === "message");
  if (values.name.length < 2) errors.name = "Enter your name.";
  if (!values.phone) errors.phone = "Enter a phone number so we can call you back.";
  else if (!toE164(values.phone)) errors.phone = "Enter a 10-digit US phone number, such as 415 555 0134.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = "Check the email address. It should look like name@example.com.";
  if (kind === "residential") {
    if (!/^\d{5}(-\d{4})?$/.test(values.zip)) errors.zip = "Enter a 5-digit ZIP code.";
  } else {
    if (!values.email) errors.email = "Enter an email address for the quote.";
    if (values.location.length < 3) errors.location = "Enter the property’s city or address.";
  }
  return { values, errors };
}
