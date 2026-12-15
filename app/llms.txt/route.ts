import { contact, experience, hero, nav, numbers, people, results, site } from "@/content";

export const dynamic = "force-static";

// Built from src/content.ts so the AI-readable copy never drifts from the page.
const lines = [
  `# ${site.name}`,
  "",
  `> ${site.description}`,
  "",
  hero.subline,
  "",
  "## Sections",
  ...nav.map((item) => `- [${item.label}](${site.url}/${item.href})`),
  "",
  `## ${numbers.title}`,
  ...numbers.rows.map((row) => {
    const note = "note" in row ? ` (${row.note})` : "";
    return `- ${row.label}: ${row.value}${note}`;
  }),
  "",
  `## ${results.title}`,
  ...results.items.flatMap((item) => [
    `### ${item.title}`,
    `${item.org}${item.stack ? `, ${item.stack}` : ""}`,
    ...(item.intro ? ["", item.intro] : []),
    ...(item.rows ?? []).map((row) => `- ${row.term}: ${row.text}`),
    ...(item.compares ?? []).map((c) => `- ${c.title}: before ${c.beforeLabel}, now ${c.nowLabel}`),
    ...(item.extra
      ? [`- ${item.extra.title}`, ...item.extra.rows.map((r) => `  - ${r.term}: ${r.text}`)]
      : []),
    ...(item.timeline ?? []).map((row) => `- ${row.term}: ${row.text}`),
    "",
  ]),
  `## ${people.title}`,
  people.lead,
  ...people.stories.map((story) => `- ${story.tag}: ${story.text}`),
  "",
  people.closing,
  "",
  `### ${people.howTitle}`,
  ...people.how.map((row) => `- ${row.term}: ${row.text}`),
  "",
  `## ${experience.title}`,
  `${experience.company} (${experience.companyMeta})`,
  ...experience.roles.map((role) => `- ${role.period}, ${role.title}: ${role.text}`),
  "",
  experience.before,
  "",
  `- ${experience.recognitionTitle}: ${experience.recognition.join("; ")}`,
  `- ${experience.toolsTitle}: ${experience.tools}`,
  "",
  "## Contact",
  `- [${contact.linkedin}](${site.linkedin})`,
  `- [${contact.title}](${site.url}/#contact)`,
  "",
];

export function GET() {
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
