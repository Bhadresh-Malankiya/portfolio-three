/**
 * The public résumé. One canonical PDF at `public/downloads/`; the older
 * file names are identical copies kept so existing links keep working.
 */
export const downloads = {
  resume: {
    kicker: "The résumé",
    title: "Bhadreshkumar Malankiya",
    subtitle: "Senior Software Engineer / Technical Lead, Full Stack",
    file: "/downloads/bhadresh-malankiya-resume.pdf",
    filename: "Bhadreshkumar-Malankiya-Resume.pdf",
    sizeLabel: "56 KiB",
    pages: 2,
    stats: ["2 pages", "Building since 2018"],
    cta: "Download the résumé",
  },
} as const;
