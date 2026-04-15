import type { SVGProps } from 'react';

const paths: Record<string, JSX.Element> = {
  spool: (
    <>
      <rect x="5" y="8" width="14" height="8" rx="1" />
      <path d="M3 6h18M3 18h18" />
      <path d="M9 10v4M12 10v4M15 10v4" />
    </>
  ),
  needle: (
    <>
      <path d="M20 4L4 20" />
      <circle cx="6" cy="18" r="2" />
      <path d="M14 4h6v6" />
    </>
  ),
  sewing: (
    <>
      <path d="M3 14h18v5H3z" />
      <circle cx="18" cy="9" r="2" />
      <path d="M18 11v3" />
      <path d="M5 14v5" />
      <path d="M7 19h10" />
    </>
  ),
  factory: (
    <>
      <path d="M3 20V9l5 3V9l5 3V9l5 3V20z" />
      <path d="M7 20v-4M12 20v-4M17 20v-4" />
    </>
  ),
  shop: (
    <>
      <path d="M3 9l2-5h14l2 5" />
      <path d="M4 9v11h16V9" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  truck: (
    <>
      <path d="M3 7h11v9H3z" />
      <path d="M14 10h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
  brain: (
    <>
      <path d="M8 6a3 3 0 013 3v9a3 3 0 11-6 0 3 3 0 01-1-5 3 3 0 014-3 3 3 0 010-4z" />
      <path d="M16 6a3 3 0 00-3 3v9a3 3 0 106 0 3 3 0 001-5 3 3 0 00-4-3 3 3 0 000-4z" />
      <path d="M9 9h2M13 9h2M9 13h6M9 17h3" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  tag: (
    <>
      <path d="M20 12l-8 8-8-8 8-8h8v8z" />
      <circle cx="15" cy="9" r="1.5" />
    </>
  ),
  rupee: (
    <>
      <path d="M6 5h12" />
      <path d="M6 9h12" />
      <path d="M6 13h6a4 4 0 000-8" />
      <path d="M6 13l8 7" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V6M4 20h16M8 16v-5M12 16V8M16 16v-3" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
  network: (
    <>
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="M7 6h10M6 8l5 3M18 8l-5 3M13 13l5 4M11 13l-5 4" />
    </>
  ),
  check: <path d="M5 12l5 5 9-11" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  plug: (
    <>
      <path d="M9 3v4M15 3v4" />
      <rect x="7" y="7" width="10" height="7" rx="1" />
      <path d="M12 14v4" />
      <path d="M10 22h4" />
    </>
  ),
  blindfold: (
    <>
      <path d="M3 10c3-4 15-4 18 0" />
      <path d="M3 14h18" />
      <path d="M6 14l-2 4M18 14l2 4M10 14l-1 5M14 14l1 5" />
    </>
  ),
  mapPin: (
    <>
      <path d="M12 22s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 4h8v4a4 4 0 11-8 0z" />
      <path d="M4 4h4M16 4h4" />
      <path d="M10 14v4h4v-4" />
      <path d="M8 22h8" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M10 18h4" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M3 10h18M10 10v8" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M9 8h5a2.5 2.5 0 010 5H9" />
      <path d="M9 13l5 5" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="1.5" />
      <path d="M8 11V8a4 4 0 018 0v3" />
    </>
  ),
  flywheel: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4c2 4 2 12 0 16M4 12c4-2 12-2 16 0" />
    </>
  ),
  cycle: (
    <>
      <path d="M4 12a8 8 0 0114-5" />
      <path d="M20 12a8 8 0 01-14 5" />
      <path d="M18 3v4h-4M6 21v-4h4" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a13 13 0 010 18M12 3a13 13 0 000 18" />
    </>
  ),
  cotton: (
    <>
      <circle cx="8" cy="12" r="3" />
      <circle cx="14" cy="10" r="3" />
      <circle cx="13" cy="15" r="2.5" />
      <path d="M12 18v3" />
    </>
  ),
};

type IconProps = SVGProps<SVGSVGElement> & { name: keyof typeof paths };

export default function Icon({ name, className = '', strokeWidth = 1.6, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth as number}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
