import type { ReactNode } from "react";
import type { DalenActionIcon } from "./model";

export type DalenIconName =
  | "eye"
  | "bell"
  | "copy"
  | "chevron"
  | "card"
  | DalenActionIcon;

interface DalenIconProps {
  name: DalenIconName;
  className?: string;
}

interface DalenVectorProps {
  className?: string;
}

const paths: Record<DalenIconName, ReactNode> = {
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  card: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20M6 15h4" />
    </>
  ),
  scan: (
    <>
      <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10" />
      <path d="M8 8h2v2H8zM14 8h2v2h-2zM8 14h2v2H8zM14 14h2v2h-2z" />
    </>
  ),
  arrowUp: <path d="M12 19V5m-6 6 6-6 6 6" />,
  arrowDown: <path d="M12 5v14m6-6-6 6-6-6" />,
  network: (
    <>
      <circle cx="12" cy="5" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="m11 7-5 9m7-9 5 9M7 18h10" />
    </>
  ),
};

export function DalenIcon({ name, className }: DalenIconProps) {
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

export function DalenMark({ className }: DalenVectorProps) {
  return (
    <svg
      viewBox="320 360 610 500"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M 894 397 H 777 C 759 397 744 403 732 416 L 644 527 C 629 546 608 558 583 559 H 476 C 461 559 448 567 438 581 L 354 713 H 468 C 485 713 499 705 511 691 L 558 634 C 580 608 607 590 638 585 C 647 583 657 583 668 583 H 734 C 750 583 762 575 772 562 Z" />
      <path d="M 588 641 C 609 647 621 657 635 675 L 722 788 C 739 809 759 820 783 820 H 882 L 761 659 C 746 640 724 628 701 624 C 684 621 665 622 648 622 C 625 622 605 629 588 641 Z" />
    </svg>
  );
}

export function DalenCurrency({ className }: DalenVectorProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.5 4.5H12C16.2 4.5 19 7.6 19 12C19 16.4 16.2 19.5 12 19.5H6.5V4.5Z" />
      <path d="M3.5 10.2h11M3.5 13.8h11" />
    </svg>
  );
}
