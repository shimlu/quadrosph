import { BRAND } from '@/data/brand';

export function getMessengerUrl(): string {
  return BRAND.messengerUrl;
}

export function getViberUrl(): string {
  return BRAND.viberUrl;
}

export function getPhoneHref(): string {
  return BRAND.phoneHref;
}

export function buildEmailUrl(subject: string, body: string): string {
  return `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function copyAndOpenMessenger(message?: string): Promise<boolean> {
  let copied = false;
  if (message && typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(message);
      copied = true;
    } catch {
      copied = false;
    }
  }
  if (typeof window !== 'undefined') {
    window.open(getMessengerUrl(), '_blank', 'noopener,noreferrer');
  }
  return copied;
}
