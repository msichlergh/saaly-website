import { ChangelogEntry } from "@/components/changelog/ChangelogEntry";
import { CHANGELOG_ENTRIES } from "@/content/changelog";

/** The vertical list of releases, newest first, each divided by a hairline rule. */
export function ChangelogList() {
  return (
    <ul className="flex flex-col">
      {CHANGELOG_ENTRIES.map((entry) => (
        <ChangelogEntry key={entry.version} entry={entry} />
      ))}
    </ul>
  );
}
