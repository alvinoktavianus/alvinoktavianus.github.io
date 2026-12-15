import { experience, site } from "@/content";

// Only facts already on the page: name, role, employer, school, tools, LinkedIn.
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: `${site.url}/`,
      image: `${site.url}/og.png`,
      jobTitle: "Head of Engineering (Cloud)",
      worksFor: { "@type": "Organization", name: experience.company },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Binus University" },
      knowsAbout: experience.tools.split(", "),
      sameAs: [site.linkedin],
    },
  ],
};

export function JsonLd() {
  // "<" is escaped so the JSON can never close the script tag.
  const json = JSON.stringify(graph).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
