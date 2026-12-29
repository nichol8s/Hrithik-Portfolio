import { media } from "./media";

export type BrandContribution = {
  name: string;
  focus: string[];
  note?: string;
  metrics?: { label: string; items: string[] };
};

export const meta = {
  slug: "meta-clutch",
  title: "Meta Clutch",
  role: "Creative Production & Video Editing",
  category: "Advertising / Automotive / Digital Media",
  overview:
    "Worked with Meta Clutch on creative production and advertising-related projects for automotive, motorcycle and lifestyle brands — contributing to video editing, promotional communication and product-focused visual storytelling.",
  context:
    "This experience introduced me to the creative requirements of established automotive brands and professional advertising production. All brands listed below represent projects undertaken through Meta Clutch.",
  responsibilities: [
    "Video editing",
    "Advertising creatives",
    "Social media content production",
    "Promotional communication",
    "Product-focused visual storytelling",
    "Creative campaign execution",
  ],
  relationship: "Brands worked on through Meta Clutch",
  brandDetails: [
    {
      name: "BMC India",
      focus: [
        "Automotive product communication",
        "Creative advertising and promotional content",
        "Product-focused editing and visual presentation",
      ],
    },
    {
      name: "Dainese India",
      focus: [
        "Motorcycle riding gear advertising",
        "Social media content production",
        "Product-focused video editing",
        "Creative campaign communication",
      ],
      metrics: {
        label: "Selected project output",
        items: ["10 reels", "25 posts", "30 stories"],
      },
    },
    {
      name: "Orion Motors",
      focus: [
        "Automotive promotional content",
        "Advertising and creative production",
      ],
    },
    {
      name: "Moto Madness",
      focus: [
        "Motorcycle and riding culture content",
        "Promotional and social media creatives",
      ],
    },
    {
      name: "AGV",
      focus: [
        "Motorcycle helmet product communication",
        "Creative advertising",
        "Content editing",
      ],
    },
    {
      name: "Reise Moto",
      focus: [
        "Motorcycle accessories and riding gear promotions",
        "Retail advertising and campaign creatives",
        "Promotional content for a multi-brand retail environment",
      ],
    },
  ] as BrandContribution[],
  brands: [
    "BMC India",
    "Dainese India",
    "Orion Motors",
    "Moto Madness",
    "AGV",
    "Reise Moto",
  ],
  contribution:
    "Dainese India selected project output: 10 reels, 25 posts and 30 stories.",
  media: media.meta,
};

export const zuno = {
  slug: "zuno-media-management",
  title: "Zuno Media Management",
  role: "Founder",
  category: "Independent Venture / Media Management / Digital Marketing",
  location: "Kerala, India",
  logo: media.zunoLogo,
  overview:
    "Zuno Media Management is an independent media management venture founded by Hrithik to help businesses and institutions build their digital identity and communicate effectively with their audiences.",
  ethos:
    "The name Zuno is inspired by the idea of listening and understanding, reflecting the approach behind the venture. Rather than treating social media as simply a platform for posting content, Zuno focuses on understanding the organisation, developing its communication and creating content that serves a purpose.",
  responsibilities: [
    "Social media management",
    "Content strategy",
    "Brand communication",
    "Creative design",
    "Video production & editing",
    "Promotional campaigns",
    "Digital marketing",
    "Social media growth",
    "Local business promotion",
    "Advertising & copywriting",
  ],
  client: {
    title: "KEALPS Eswaramangalam",
    category: "Educational Institution / Social Media Management",
    agency: "Zuno Media Management",
    overview:
      "A school-focused digital communication project aimed at improving the institution’s online presence and making its activities, achievements and identity more visible.",
    responsibilities: [
      "Social media content planning",
      "Instagram & Facebook communication",
      "School event coverage",
      "Promotional posters & creative designs",
      "Reels & video content",
      "School awareness campaigns",
      "Student achievement communication",
      "Search-friendly captions",
      "Local audience targeting",
      "Community engagement through WhatsApp sharing",
      "Developing a consistent digital identity",
    ],
    campaign: "Christmas at KEALPS",
    campaignOverview:
      "A festive content campaign documenting Christmas celebrations at the school, including a video featuring two Santa Claus characters visiting the institution.",
    campaignContributions: [
      "Creative direction",
      "Video editing",
      "Montage planning",
      "AI-assisted visual production",
      "Intro and outro development",
      "Social media presentation and publishing",
    ],
    contribution:
      "Creative direction, video editing, montage planning, AI-assisted visual production, intro and outro development, and social media presentation and publishing.",
    media: media.kealps,
  },
  media: media.zuno,
};
