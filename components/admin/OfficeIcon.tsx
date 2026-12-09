const strokes = {
  bell: "M5 10a7 7 0 0 1 14 0c0 4 1 5.5 2 7H3c1-1.5 2-3 2-7z M10 20a2.5 2.5 0 0 0 4 0",
  close: "M6 6l12 12 M18 6 6 18",
  arrow: "M4 12h15 M14 6l6 6-6 6",
  back: "M20 12H5 M11 6l-6 6 6 6",
  chevron: "m9 5 7 7-7 7",
  external:
    "M14 3h7v7 M21 3l-11 11 M11 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6",
  copy: "M8 8h12v13H8z M16 8V3H3v13h5",
  check: "m4 12 5 5L20 6",
  chain:
    "m10 13 4-4 M9 15l-2 2a3.5 3.5 0 0 1-5-5l5-5a3.5 3.5 0 0 1 5 0 M15 9l2-2a3.5 3.5 0 0 1 5 5l-5 5a3.5 3.5 0 0 1-5 0",
  day: "M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4",
  note: "M5 3h14v14l-4 4H5z M8 8h8 M8 12h6",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 6v6l4 2",

  overview: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  orders: "M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6",
  menu: "M4 15a8 8 0 0 1 16 0 M2 16h20 M4 19h16 M12 5V3",
  inventory: "m3 7 9-4 9 4v10l-9 4-9-4z M3 7l9 5 9-5 M12 12v9",
  stocktakes: "M5 4h14v17H5z M9 4V2h6v2 M8 10l1 1 2-3 M13 10h3 M8 16h8",
  accounting: "M3 5h17v15H3z M3 8h17 M15 12h6v5h-6z",
  tune: "M3 7h7 M14 7h7 M3 17h11 M18 17h3 M10 4v6 M16 14v6",
  rail: "M3 4h18v16H3z M9 4v16",
  search: "M17 17l4 4 M18 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
  columns: "M3 4h18v16H3z M9 4v16 M15 4v16",
  bars: "M3 6h18 M3 12h18 M3 18h18",
} as const;
export function OfficeIcon({ name }: { name: keyof typeof strokes }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={strokes[name]} />
    </svg>
  );
}
