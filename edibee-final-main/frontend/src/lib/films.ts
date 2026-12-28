export type Film = { name: string; kind: string; file: string; wide?: boolean };

export const films: Film[] = [
  { name: "Dahi Handi", kind: "event film", file: "dahihandi", wide: true },
  { name: "Sevaco", kind: "AI ad", file: "sevaco" },
  { name: "Political journey", kind: "podcast teaser", file: "treaser", wide: true },
  { name: "Summer campaign", kind: "social reel", file: "summer" },
  { name: "Match day", kind: "event film", file: "football", wide: true },
  { name: "Origins", kind: "motion graphics", file: "worldmap-2" },
  { name: "Kinetic titles", kind: "motion graphics", file: "motion-2", wide: true },
  { name: "AI trend", kind: "AI video", file: "aitrend" },
];
