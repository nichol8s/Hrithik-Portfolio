import { media } from "./media";

export const profile = {
  fullName: "Hrithik Syam",
  shortName: "HS",
  wordmark: "Hrithik Syam",
  location: "Kerala, India",
  portrait: media.portrait,
  showreel: media.showreel,
  positioning: "Creativity × Communication × Business",
  supportingIdentity: ["Creative Strategy.", "Media.", "Storytelling."],
  tagline: "Turning Ideas Into Visual Communication.",
  roles: [
    "Founder, Zuno Media Management",
    "Media & Communication Student",
    "Content Creator",
    "Creative & Digital Marketing Professional",
  ],
  intro:
    "Media and communication student, content creator, and founder of Zuno Media Management — working across automotive advertising, brand communication, and visual storytelling.",
  biography: [
    "I’m a media and communication student, content creator and aspiring entrepreneur interested in the intersection of creativity, technology, business and storytelling.",
    "My experience spans automotive advertising, digital content production, social media marketing, brand communication and creative execution.",
    "I’ve worked on advertising and content projects for automotive and lifestyle brands through Meta Clutch, contributing to creative production and editing. Alongside this industry experience, I’m building Zuno Media Management, an independent media management venture focused on helping businesses and institutions establish a stronger digital presence.",
    "From developing a brand’s identity and planning its communication to producing content and executing campaigns, I enjoy being involved in the entire creative process.",
    "My interests extend beyond media into automotive culture, motorsport, business, design and emerging technologies.",
  ],
  philosophy: [
    "Understand the brand.",
    "Find the story.",
    "Build the communication.",
    "Execute the idea.",
  ],
  languages: ["English", "Hindi", "Malayalam"],
  contact: {
    email: "hrithiksyam2004@gmail.com",
    phone: null as string | null, // intentionally omitted pending explicit approval
    linkedin: "https://www.linkedin.com/in/hrithik-syam-b3547627b/",
    instagram: "https://www.instagram.com/hrithik_syam/",
    resume: "/documents/hrithik-syam-cv.pdf",
    resumeDownloadName: "Hrithik-Syam-CV.pdf",
  },
};

export const education = [
  {
    institution: "Amrita Vishwa Vidyapeetham",
    degree: "B.A. (Hons) with Research — Mass Communication",
    detail: "Minor in Business Management & Media",
    location: "Coimbatore, Tamil Nadu",
    period: "2024 – Present",
    // Internal verification note: prior brief listed expected graduation 2029; CV lists 2024 – Present.
    expected: 2029,
    interests: [
      "Mass Communication",
      "Advertising",
      "Public Relations",
      "Digital Media",
      "Film Studies",
      "Marketing",
      "Business & Entrepreneurship",
      "Media Production",
      "Visual Communication",
    ],
    achievements: [] as string[],
    certifications: [] as string[],
    projects: [] as string[],
  },
  {
    institution: "University of Calicut",
    degree: "Bachelor of Commerce",
    detail: "",
    location: "Kerala, India",
    period: "2022 – 2025",
    // Internal verification note: CV lists 2022 – 2025 (or Expected 2025); confirm final status.
    expected: 2025,
    interests: [],
    achievements: [] as string[],
    certifications: [] as string[],
    projects: [] as string[],
  },
];
