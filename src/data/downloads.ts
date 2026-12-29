/**
 * The public résumé. One canonical PDF at `public/downloads/`; the older
 * file names are identical copies kept so existing links keep working.
 */
export const downloads = {
  resume: {
    kicker: "The résumé",
    title: "Bhadresh Malankiya",
    subtitle: "Senior Software Engineer · AI Forward Deployed Engineer",
    file: "/downloads/bhadresh-malankiya-resume.pdf",
    filename: "Bhadresh-Malankiya-Resume.pdf",
    sizeLabel: "48 KiB",
    pages: 2,
    stats: ["2 pages", "8+ years, focused"],
    cta: "Download the résumé",
  },
} as const;
