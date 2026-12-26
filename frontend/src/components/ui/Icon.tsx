const paths = {
  chevron: "m6 9 6 6 6-6",
  plus: "M12 5v14M5 12h14",
  close: "m6 6 12 12M18 6 6 18",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  location: "M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  requests: "M6 3h9l4 4v14H5V3h1Zm8 0v5h5M9 12h6m-6 4h4",
  quotes: "M3 4h18v13H9l-5 4v-4H3ZM8 9h2v2l-2 2m6-4h2v2l-2 2",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2",
  filter: "M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z",
  check: "m4 12 5 5L20 6",
  maintenance: "M21 6a6 6 0 0 1-7 8l-7 7-4-4 7-7a6 6 0 0 1 8-7l-4 4 3 3Z",
  cleaning: "M10 3q0 9 8 9-8 0-8 9 0-9-8-9 8 0 8-9ZM19 2v5m-2.5-2.5h5M19 17v4m-2-2h4",
  laptop: "M4 5h16v12H4zM2 20h20M10 9l-2 2 2 2m4-4 2 2-2 2",
  water: "M12 2S5 10 5 14a7 7 0 0 0 14 0c0-4-7-12-7-12ZM9 14q0 3 3 3",
  bolt: "M14 2 4 14h7l-1 8 10-12h-7Z",
  box: "m12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5m-9 5v10M7 5l9 5",
  design: "m4 15 12-12 5 5L9 20l-6 1Zm9-9 5 5M4 15l5 5",
};

export type IconName = keyof typeof paths;

export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      className="shrink-0">
      <path d={paths[name]} />
    </svg>
  );
}
