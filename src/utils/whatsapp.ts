import { SITE } from "../config/site";

/** Build a wa.me link for the site's WhatsApp number, with an optional pre-filled message. */
export function getWhatsAppUrl(message?: string): string {
  const digits = SITE.phone.replace(/\D/g, "");
  return message ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : `https://wa.me/${digits}`;
}
