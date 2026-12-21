import { contact } from "./site";

const linkedInHosts = new Set(["linkedin.com", "www.linkedin.com"]);

export function contactEmail(): string | null {
  return process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null;
}

export function contactMailto(): string | null {
  const email = contactEmail();
  if (!email) {
    return null;
  }
  return `mailto:${email}?subject=${encodeURIComponent(contact.emailSubject)}`;
}

export function linkedInUrl(): string | null {
  const value = process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim();
  if (!value) {
    return null;
  }
  try {
    const url = new URL(value);
    return url.protocol === "https:" && linkedInHosts.has(url.hostname) ? url.toString() : null;
  } catch {
    return null;
  }
}
