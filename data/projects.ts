import { meta, zuno, type BrandContribution } from "./experience";
import { media, type Media } from "./media";

export type SubProject = {
  title: string;
  format: string;
  summary: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  status?: string;
  location?: string;
  year?: number;
  role: string;
  overview: string;
  context?: string;
  ethos?: string;
  responsibilities: string[];
  tagline?: string;
  positioningNote?: string;
  contribution?: string;
  relationship?: string;
  brands?: string[];
  brandDetails?: BrandContribution[];
  subProjects?: SubProject[];
  client?: typeof zuno.client;
  media: Media;
};

export const experiments: Project[] = [
  {
    title: "Shot in Reality",
    slug: "shot-in-reality",
    category: "Automotive Culture / Motorsport / Brand Development",
    status: "Independent brand concept",
    role: "Brand concept development",
    tagline: "Automotive Culture. Captured Frame by Frame.",
    positioningNote:
      "Proposed brand positioning: “India’s First Automotive & Motorsport Poster Brand” — exploratory positioning concept, not a verified market-first claim.",
    overview:
      "An independent automotive and motorsport poster brand concept focused on capturing machines, athletes and automotive culture through editorial visual storytelling.",
    responsibilities: [
      "Motorsport poster design",
      "Automotive photography",
      "Rider and athlete storytelling",
      "Custom car culture",
      "Motocross",
      "Rally",
      "Drift racing",
      "Drag racing",
      "Automotive editorial design",
    ],
    media: media.posters,
  },
  {
    title: "Automotive Creative Explorations",
    slug: "automotive-explorations",
    category: "Automotive Advertising / Creative Direction",
    status: "Independent concepts",
    role: "Creative direction & promotional design",
    overview:
      "An ongoing collection of independent creative concepts exploring motorcycle culture, automotive brands, product storytelling and advertising direction — distinct from commissioned client campaigns.",
    responsibilities: [
      "Motorcycle campaign concepts",
      "Product advertisements",
      "Automotive photography",
      "Creative copywriting",
      "Promotional designs",
      "Brand communication experiments",
    ],
    subProjects: [
      {
        title: "Royal Enfield",
        format: "Independent Social Media Concept",
        summary:
          "Content ideas and branding concepts focused on storytelling and audience engagement.",
      },
      {
        title: "Throttle Heat",
        format: "Product Concept Presentation",
        summary:
          "Created and presented a motorcycle heated grip concept covering product idea, consumer need, and communication strategy.",
      },
    ],
    media: media.automotive,
  },
  {
    title: "Academic Media Productions",
    slug: "academic-productions",
    category: "Film / Video Production / Media Studies",
    status: "Mass Media coursework",
    role: "Media student",
    overview:
      "Selected productions developed within the B.Com + B.A. Mass Media Communication programme at Amrita Vishwa Vidyapeetham.",
    subProjects: [
      {
        title: "Safe on Paper?",
        format: "Video Essay",
        summary:
          "A video essay exploring women’s safety and the gap between policy and lived reality.",
      },
      {
        title: "BAJA 20",
        format: "Short-Form Automotive Video",
        summary:
          "A fast-paced academic video assignment built around 20 vehicle components in 20 seconds.",
      },
      {
        title: "Planned Obsolescence",
        format: "Academic Case Study",
        summary:
          "Comparative analysis of two consumer products examining marketing strategy, consumer behaviour, and ethics.",
      },
      {
        title: "Event Promotion & Communication",
        format: "Academic Event Work",
        summary:
          "Assisted in planning, promoting, and producing communication materials and outreach for a departmental academic event.",
      },
    ],
    responsibilities: [
      "Video essay production",
      "Short-form automotive editing",
      "Visual storytelling",
      "Film studies & documentary coursework",
      "Photography assignments",
    ],
    media: media.academic,
  },
];

export const projects: Project[] = [meta, zuno, ...experiments];
