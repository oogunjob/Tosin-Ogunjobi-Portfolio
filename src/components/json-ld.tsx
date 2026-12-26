import { DATA } from "@/data/resume";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: DATA.name,
        givenName: "Tosin",
        familyName: "Ogunjobi",
        url: DATA.url,
        image: `${DATA.url}${DATA.avatarUrl}`,
        description: DATA.description,
        jobTitle: "Software Engineer",
        worksFor: { "@type": "Organization", name: "Microsoft" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Purdue University" },
        address: { "@type": "PostalAddress", addressLocality: "Seattle", addressRegion: "WA", addressCountry: "US" },
        sameAs: DATA.contact.social.map((s) => s.url),
        knowsAbout: DATA.skills,
      },
      { "@type": "WebSite", name: DATA.name, url: DATA.url, description: DATA.description },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
