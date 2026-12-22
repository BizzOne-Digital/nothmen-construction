/** Real job-site photos supplied by the client (public/projects). */
export const PROJECT_PHOTOS: string[] = Array.from(
  { length: 27 },
  (_, i) => `/projects/project-${String(i + 1).padStart(2, "0")}.jpeg`
);
