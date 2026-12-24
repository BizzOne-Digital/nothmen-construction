/** Real job-site photos supplied by the client (public/projects), grouped by category. */
export const PROJECT_CATEGORIES = [
  "Decks & Outdoor",
  "Basements",
  "Kitchens",
  "Interior Finishing",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type ProjectPhoto = { src: string; category: ProjectCategory; caption?: string };

const p = (n: number, category: ProjectCategory, caption?: string): ProjectPhoto => ({
  src: `/projects/project-${String(n).padStart(2, "0")}.jpeg`,
  category,
  caption,
});

export const PROJECT_PHOTOS: ProjectPhoto[] = [
  // Decks & Outdoor
  p(27, "Decks & Outdoor", "New wood deck"),
  p(7, "Decks & Outdoor", "Covered porch with cedar ceiling"),
  p(1, "Decks & Outdoor", "Deck rebuild in progress"),
  p(25, "Decks & Outdoor", "Deck framing"),
  // Basements
  p(9, "Basements", "Finished basement with fireplace"),
  p(6, "Basements", "Finished basement"),
  p(3, "Basements", "Finished basement"),
  p(14, "Basements", "Finished basement"),
  p(21, "Basements", "Finished basement"),
  p(23, "Basements", "Finished basement"),
  p(13, "Basements", "Basement stairs"),
  p(5, "Basements", "Basement stairs"),
  p(11, "Basements", "Before renovation"),
  p(12, "Basements", "Before renovation"),
  p(8, "Basements", "Framing in progress"),
  p(22, "Basements", "Framing in progress"),
  // Kitchens
  p(17, "Kitchens", "Kitchen renovation"),
  p(16, "Kitchens", "Kitchen renovation"),
  p(19, "Kitchens", "Kitchen renovation"),
  p(24, "Kitchens", "Kitchen renovation"),
  // Interior Finishing
  p(18, "Interior Finishing", "Before"),
  p(15, "Interior Finishing", "After"),
  p(2, "Interior Finishing", "Before"),
  p(20, "Interior Finishing", "After"),
  p(4, "Interior Finishing", "Hallway with wainscoting"),
];

/** Best finished shots for the homepage. */
export const HOMEPAGE_PHOTOS: ProjectPhoto[] = [27, 9, 17, 15, 6, 7].map(
  (n) => PROJECT_PHOTOS.find((x) => x.src.endsWith(`-${String(n).padStart(2, "0")}.jpeg`))!
);
