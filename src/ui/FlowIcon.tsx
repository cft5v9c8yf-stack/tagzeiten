import { ICON_STROKE } from './iconBase';

/** Small line icons naming the steps of an order (under the marks of ui/StepFlow). */
export type FlowIconName =
  | 'bed'
  | 'openHands'
  | 'bible'
  | 'foldedHands'
  | 'candle'
  | 'compass'
  | 'blessing'
  | 'moon'
  | 'people'
  | 'well'
  | 'cross'
  | 'scroll'
  | 'heart'
  | 'review'
  | 'tablets'
  | 'drop'
  | 'song'
  | 'lyre'
  | 'star'
  | 'sunrise'
  | 'sunset'
  | 'check'
  | 'clock'
  | 'sliders'
  | 'changes'
  | 'house'
  | 'pin'
  | 'archive'
  | 'unarchive'
  | 'trash'
  | 'expand'
  | 'collapse'
  | 'back'
  | 'forward'
  | 'plus'
  | 'close'
  | 'dots'
  | 'search'
  | 'chevronLeft'
  | 'chevronRight'
  | 'chevronDown'
  | 'arrowRight'
  | 'out'
  | 'grip'
  | 'import'
  | 'export'
  | 'habits'
  | 'phone'
  | 'airplane'
  | 'info'
  | 'marker'
  | 'list'
  | 'numbered'
  | 'indent'
  | 'outdent';

export const FLOW_PATHS: Record<FlowIconName, JSX.Element> = {
  // Writing field: the formatting tools (taken from Baruch's writing page)
  marker: <path d="M14.5 4.5l5 5-8 8H6.5v-5zM4 20.5h9" />,
  list: (
    <>
      <path d="M10 7h10M10 12h10M10 17h10" />
      <circle cx="5" cy="7" r="1" />
      <circle cx="5" cy="12" r="1" />
      <circle cx="5" cy="17" r="1" />
    </>
  ),
  numbered: <path d="M10 7h10M10 12h10M10 17h10M4 5.5l1.5-1V9M4 15h2.5L4 18h2.6" />,
  indent: <path d="M10 6h10M10 12h10M10 18h10M4 9l3 3-3 3" />,
  outdent: <path d="M10 6h10M10 12h10M10 18h10M7 9l-3 3 3 3" />,
  bed: <path d="M3 7v11M21 13v5M3 16h18M3 13h18M6.5 13a2 2 0 0 1 0-4h2.5a1.5 1.5 0 0 1 1.5 1.5V13" />,
  // Hands open to receive
  openHands: (
    <path d="M3 10.5l2.5 5c1 2 3 3 6.5 3s5.5-1 6.5-3l2.5-5M3 10.5c.9-.5 1.9-.2 2.4.6L7.5 14M21 10.5c-.9-.5-1.9-.2-2.4.6L16.5 14M7.5 14h9" />
  ),
  bible: (
    <>
      <path d="M6 3.5h11a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6.5A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1-1.5Z" />
      <path d="M11.5 7v7M9 9.5h5" />
    </>
  ),
  // Two hands pressed together, fingers up, the sleeves at the wrists
  foldedHands: (
    <path d="M12 3.2c-2.3 2.4-3.6 5.4-3.6 8.8v4.3L5.5 20.5h5.3l1.2-1.6 1.2 1.6h5.3l-2.9-4.2V12c0-3.4-1.3-6.4-3.6-8.8ZM12 3.2v15.7" />
  ),
  candle: (
    <path d="M9 11h6v10H9zM12 11V8.5M12 3.5c1.3 1.5 1.7 2.6 1 3.6a1.2 1.2 0 0 1-2 0c-.7-1 0-2.1 1-3.6Z" />
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-2 5-5 2 2-5Z" />
    </>
  ),
  // A hand raised in blessing
  blessing: (
    <path d="M8 21v-5.5L5.6 12a1.4 1.4 0 0 1 2.2-1.8L9 11.6V5a1.5 1.5 0 0 1 3 0v5.5M12 10.5V3.8a1.5 1.5 0 0 1 3 0v6.7M15 10.5V5.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6H8" />
  ),
  moon: <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z" />,
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="16.5" cy="9" r="2.5" />
      <path d="M15 13.6a4.5 4.5 0 0 1 6 4.4" />
    </>
  ),
  // A well under its small roof, the bucket hanging on the rope
  well: <path d="M4.5 9.5 12 4l7.5 5.5M6.5 9.5V20M17.5 9.5V20M4.5 20h15M12 9.5v3.5M10.5 13h3v3h-3z" />,
  cross: <path d="M12 3v18M7 8h10" />,
  // The creed, a written confession
  scroll: (
    <path d="M7 4h11v13a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2v-1h9v1a2 2 0 0 0 2 2M7 4a2 2 0 0 0-2 2v11M10 8h5M10 11h5" />
  ),
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />,
  // Looking back over the day
  review: <path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4M12 8v4l3 2" />,
  // The two tables of the law
  tablets: <path d="M3.5 20V9a4 4 0 0 1 8 0v11ZM12.5 20V9a4 4 0 0 1 8 0v11ZM6 12h3M6 15h3M15 12h3M15 15h3" />,
  drop: <path d="M12 3.5c3 4 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 2.5-6 5.5-10Z" />,
  song: (
    <>
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
      <path d="M9 18V6l10-2v12" />
    </>
  ),
  lyre: <path d="M7 4c-2 4-2 9 0 13h10c2-4 2-9 0-13M7 17l1 3h8l1-3M10 7v10M12 6v11M14 7v10" />,
  changes: <path d="M6 3h8.5L18 6.5V21H6ZM9 9h6M9 13h6M9 17h4" />,
  // A house with a door: "Mein Haus"
  house: <path d="M3.5 11 12 4l8.5 7M6 9v11h12V9M10 20v-5.5h4V20" />,
  star: <path d="m12 3.5 2.5 5.5 6 .6-4.5 4 1.3 5.9-5.3-2.9-5.3 2.9L8 13.6l-4.5-4 6-.6Z" />,
  sunrise: <path d="M7 17a5 5 0 0 1 10 0M2 17h20M12 4v4M9.5 6.5 12 4l2.5 2.5M4.5 10.5l1.6 1.2M19.5 10.5l-1.6 1.2" />,
  check: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.2 12.3 2.6 2.6 5-5.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </>
  ),
  // A pushpin: an entry kept at the top
  pin: <path d="M9 3.5h6M10 3.5v6.5L7 13.5h10l-3-3.5V3.5M12 13.5v7" />,
  // A box: into the Rückblick, and out again
  archive: <path d="M3.5 4.5h17v4h-17ZM5 8.5V20h14V8.5M10 12.5h4" />,
  unarchive: <path d="M3.5 4.5h17v4h-17ZM5 8.5V20h14V8.5M12 17.5v-6M9.5 14 12 11.5l2.5 2.5" />,
  trash: <path d="M4 6.5h16M9.5 6.5V4h5v2.5M6.5 6.5l1 13.5h9l1-13.5M10.5 10.5v6M13.5 10.5v6" />,
  // Two arrows out to the corners, and in again: the field enlarged, as on the iPhone and iPad
  expand: <path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5" />,
  collapse: <path d="M20 10h-6V4M4 14h6v6M14 10l6.5-6.5M10 14l-6.5 6.5" />,
  // The way back
  back: <path d="M19.5 12h-15M10.5 6l-6 6 6 6" />,
  forward: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  dots: (
    <>
      <circle cx="6" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="18" cy="12" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5.5 5.5" />
    </>
  ),
  chevronLeft: <path d="m14.5 6-6 6 6 6" />,
  chevronRight: <path d="m9.5 6 6 6-6 6" />,
  chevronDown: <path d="m6 9.5 6 6 6-6" />,
  // A way on: shaft and head
  arrowRight: <path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" />,
  // An arrow that points out of the app
  out: <path d="M7 17 17 7M9 7h8v8" />,
  // A drag handle: two columns of dots
  grip: (
    <>
      {[6, 12, 18].map((y) => (
        <g key={y}>
          <circle cx={9} cy={y} r={1.6} fill="currentColor" stroke="none" />
          <circle cx={15} cy={y} r={1.6} fill="currentColor" stroke="none" />
        </g>
      ))}
    </>
  ),
  // Back up: a tray that takes a file in
  import: <path d="M12 4v10M8.5 10.5 12 14l3.5-3.5M4.5 15.5V20h15v-4.5" />,
  // A sheet with an arrow going out
  export: <path d="M14 3H6.5v18h11V7.5ZM14 3v4.5h3.5M12 17.5v-6M9.5 14 12 11.5l2.5 2.5" />,
  // The ring of a habit, with its point
  habits: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.8" width="10" height="18.4" rx="2" />
      <path d="M11 18.2h2" />
    </>
  ),
  airplane: <path d="M21 15.5v-1.6l-8-5V4.6a1.5 1.5 0 0 0-3 0v4.3l-8 5v1.6l8-2.3v4.3l-2 1.5v1.4l3.5-1 3.5 1v-1.4l-2-1.5v-4.3Z" />,
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5M12 7.8v.2" />
    </>
  ),
  // The sun going down: the Vesper
  sunset: <path d="M7 17a5 5 0 0 1 10 0M2 17h20M12 4v5M9.5 6.5 12 9l2.5-2.5M4.5 10.5l1.6 1.2M19.5 10.5l-1.6 1.2" />,
};

/** `plain` draws in the colour of the text (buttons, chevrons); otherwise in the gold of the rose. */
export function FlowIcon({
  name,
  size = 16,
  plain,
  filled,
  stroke = ICON_STROKE,
}: {
  name: FlowIconName;
  size?: number;
  plain?: boolean;
  filled?: boolean;
  /** A heavier line for a mark that must stand out; the others keep the common stroke. */
  stroke?: number;
}) {
  return (
    <svg
      className={plain ? 'flow-icon is-plain' : 'flow-icon'}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {FLOW_PATHS[name]}
    </svg>
  );
}
