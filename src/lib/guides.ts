import guidesData from "./guides.json";

export interface GuideSection {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  author: string;
  published: string;
  readMinutes: number;
  /** Screenshot of the tool, served from public/guides/. */
  image?: string;
  imageAlt?: string;
  /** Tool routes this guide is about; drives "Related guides" on tool pages. */
  tools: string[];
  sections: GuideSection[];
}

export const guides = guidesData as Guide[];

export const guideBySlug = (slug: string | undefined) => guides.find((g) => g.slug === slug);

export const guidesForTool = (route: string) => guides.filter((g) => g.tools.includes(route));

export const formatGuideDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
