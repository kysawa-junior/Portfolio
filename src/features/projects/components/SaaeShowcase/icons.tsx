import type { ReactNode } from "react";
import type { SaaeServiceIcon } from "./model";

export type ShowcaseIconName =
  | "bell"
  | "settings"
  | "calendar"
  | "qr"
  | "chevron"
  | "code"
  | "person"
  | "lock"
  | "eye"
  | "wrench"
  | "plus"
  | "renew"
  | "check"
  | "block"
  | "document"
  | "chat"
  | "mail"
  | "phone"
  | "location"
  | "logout"
  | "back"
  | "doneAll"
  | "attach"
  | "send"
  | "moon"
  | "info"
  | SaaeServiceIcon;

interface ShowcaseIconProps {
  name: ShowcaseIconName;
  className?: string;
}

const paths: Record<ShowcaseIconName, ReactNode> = {
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  qr: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3zM19 14h2M14 19h3v2M21 19v2h-2" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  receipt: (
    <>
      <path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2Z" />
      <path d="M9 7h6M9 11h6M9 15h4" />
    </>
  ),
  drop: <path d="M12 22a7 7 0 0 0 7-7c0-5-7-13-7-13S5 10 5 15a7 7 0 0 0 7 7Z" />,
  home: (
    <>
      <path d="m3 11 9-8 9 8M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M2 20h20" />
    </>
  ),
  code: <path d="m8 9-3 3 3 3m8-6 3 3-3 3m-3-9-2 12" />,
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  wrench: <path d="M14.7 6.3a4 4 0 0 0-5-5L12 3.6 9.6 6 7.3 3.7a4 4 0 0 0 5 5L3 18a2.1 2.1 0 0 0 3 3l8.7-8.7a4 4 0 0 0 5-5L17.4 9.6 15 7.2l2.3-2.3a4 4 0 0 0-2.6 1.4Z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  renew: <path d="M20 7v5h-5M4 17v-5h5M6.1 8a7 7 0 0 1 11.7-2L20 9M4 15l2.2 3A7 7 0 0 0 18 16" />,
  check: <path d="m5 12 4 4L19 6" />,
  block: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m5.6 5.6 12.8 12.8" />
    </>
  ),
  document: (
    <>
      <path d="M6 2h8l4 4v16H6V2Z" />
      <path d="M14 2v5h5M9 12h6M9 16h6" />
    </>
  ),
  chat: <path d="M21 12a8 8 0 0 1-8 8H5l-3 2 1-5a9 9 0 1 1 18-5Z" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-4-2-2 2c-3.5-1.5-6.5-4.5-8-8l2-2-2-4Z" />,
  location: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  logout: <path d="M10 4H5v16h5M14 8l4 4-4 4M8 12h10" />,
  back: <path d="M19 12H5m6-6-6 6 6 6" />,
  doneAll: <path d="m2 12 4 4L16 6M9 15l2 2L21 7" />,
  attach: <path d="m8 12 6-6a4 4 0 0 1 6 6l-8 8a6 6 0 0 1-8-8l8-8" />,
  send: <path d="m22 2-7 20-4-9-9-4 20-7Z M11 13 22 2" />,
  moon: <path d="M20 15a8 8 0 0 1-11-11 9 9 0 1 0 11 11Z" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7h.01" />
    </>
  ),
};

export function ShowcaseIcon({ name, className }: ShowcaseIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
