export const SITE_DOMAIN_CONFIRM = '[[CONFIRM: domain]]';

export const SITE_BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') ||
  `https://${SITE_DOMAIN_CONFIRM}`;
