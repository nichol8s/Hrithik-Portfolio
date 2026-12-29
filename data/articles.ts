export type PublishedArticle = {
  id: string;
  publication: string;
  headline: string;
  summary: string;
  publishedDate: string;
  category: string;
  byline: string;
  authorshipNote: string;
  url: string;
  verificationStatus: "Verified live (HTTP 200)";
};

/**
 * Verified directly via HTTP fetch on 2026-12-29.
 * Both articles carry the institutional byline "PuneMirror Bureau" on punemirror.com;
 * individual authorship is intentionally left unclaimed where not shown on the published page.
 */
export const publishedArticles: PublishedArticle[] = [
  {
    id: "01",
    publication: "Pune Mirror",
    headline: "Ferrari unveils the HC25, a One-Off project based on the F8 Spider",
    summary:
      "Coverage of Ferrari’s one-off Special Projects roadster built on the F8 Spider platform, powered by a 720 hp twin-turbo V8 with bespoke exterior styling.",
    publishedDate: "May 19, 2026",
    category: "Automobile",
    byline: "PuneMirror Bureau",
    authorshipNote: "Published under the PuneMirror Bureau byline.",
    url: "https://punemirror.com/automobile/ferrari-hc25-one-off-f8-spider-special-project/",
    verificationStatus: "Verified live (HTTP 200)",
  },
  {
    id: "02",
    publication: "Pune Mirror",
    headline: "Honda India recalls CB1000 Hornet SP",
    summary:
      "Report on Honda Motorcycle & Scooter India’s recall of CB1000 Hornet SP units built between September 2024 and August 2025 over fuel feed hose routing and engine oil consumption, with free repairs at BigWing dealerships.",
    publishedDate: "May 12, 2026",
    category: "Auto / News",
    byline: "PuneMirror Bureau",
    authorshipNote: "Published under the PuneMirror Bureau byline.",
    url: "https://punemirror.com/news/honda-cb1000-hornet-sp-recall-india-fuel-hose-engine-oil-issue/",
    verificationStatus: "Verified live (HTTP 200)",
  },
];
