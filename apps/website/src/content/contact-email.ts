import { contact } from "./site";

export function contactMailto(): string | null {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  if (!email) {
    return null;
  }
  return `mailto:${email}?subject=${encodeURIComponent(contact.emailSubject)}`;
}
