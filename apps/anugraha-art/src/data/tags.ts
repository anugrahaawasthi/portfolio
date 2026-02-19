export const TAGS = [
  "Street",
  "Night",
  "Architecture",
  "Portrait",
  "Cars",
  "Landscape",
  "Documentary",
  "Abstract",
] as const;

export type Tag = (typeof TAGS)[number];

