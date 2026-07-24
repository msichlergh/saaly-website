/**
 * The three releases the changelog lists. Copy is verbatim from
 * `docs/research/pages/changelog.md`.
 *
 * The de-duplicated outline keeps one copy of each string across the whole page,
 * which collapses the per-entry date and category labels into the single instances
 * that appear first. The original capture shows all three entries carrying their
 * own "Apr 25, 2026" and their own category, and "Learn more" on the first two
 * releases only — that is what is reproduced here.
 */

export interface ChangelogEntry {
  version: string;
  date: string;
  category: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  /** 3.2 ships without the link; 4.1 and 4.0 carry it. */
  hasLearnMore: boolean;
}

export const CHANGELOG_ENTRIES: readonly ChangelogEntry[] = [
  {
    version: "4.1",
    date: "Apr 25, 2026",
    category: "Security",
    title: "Bug fixes & security patches",
    body: "This release focuses on bug fixes and security patches for a smoother, more secure platform. We’ve resolved minor workflow automation bugs and enhanced security protocols with upgraded encryption to better protect data.",
    image: "/images/changelog/mXjgjIJEBgLClKpW8dawlDzOqw.png",
    imageAlt:
      "A stack of onboarding cards, each with a coloured icon tile, on a white background.",
    hasLearnMore: true,
  },
  {
    version: "4.0",
    date: "Apr 25, 2026",
    category: "Features",
    title: "Faster builder",
    body: "We’ve enhanced the building process for faster, more responsive performance. Expect quicker task completion, improved rendering speeds, and smoother interactions when creating workflows or adding new tools.",
    image: "/images/changelog/viYR4ZDDRoRU2aVsMcAOprNgp3s.png",
    imageAlt:
      "Two connected workflow builder nodes, one completed and one running, above an Ask me anything input.",
    hasLearnMore: true,
  },
  {
    version: "3.2",
    date: "Apr 25, 2026",
    category: "Improvements",
    title: "Enhanced performance",
    body: "This update significantly improves data processing and real-time workflows. With backend optimizations, users can now manage larger datasets and complex workflows faster, ensuring quicker task execution and less lag, even with high-volume data.",
    image: "/images/changelog/kOOittUZJmRbnmvxirCVp2yLT0.png",
    imageAlt:
      "Two white isometric blocks of different heights, drawn as a line illustration.",
    hasLearnMore: false,
  },
];

export const CHANGELOG_FILTERS: readonly string[] = [
  "All",
  "Features",
  "Improvements",
  "Fixes",
  "Security",
];
