/* Lucide no longer ships brand marks, so these are drawn here. */
const common = { viewBox: "0 0 24 24", width: 18, height: 18, fill: "none", stroke: "currentColor", strokeWidth: 1.6, "aria-hidden": true } as const;

export const InstagramIcon = () => (
  <svg {...common}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="0.8" fill="currentColor" />
  </svg>
);

export const FacebookIcon = () => (
  <svg {...common}>
    <circle cx="12" cy="12" r="9" />
    <path d="M13.5 21v-8h2.5M10 13h3.5v-2.5q0-2.5 2.5-2.5" />
  </svg>
);

export const WhatsAppIcon = () => (
  <svg {...common}>
    <path d="M4 20l1.4-4.2A8.5 8.5 0 1 1 8.5 19Z" />
    <path d="M9 8.5c0 4 3 7 6.5 7l1-1.5-2.2-1-1 1c-1.4-.6-2.4-1.6-3-3l1-1-1-2.2Z" />
  </svg>
);
