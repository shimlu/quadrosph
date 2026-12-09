import { SHOWROOM } from '@/data/showroom';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SHOWROOM.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getMessengerUrl(): string {
  return SHOWROOM.messengerUrl;
}

