import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { IntroSequence } from "@/components/cinematic/IntroSequence";
import { CinematicDirector } from "@/components/cinematic/CinematicDirector";
import { profile } from "@/data/profile";
import "./globals.css";
import "./cinematic.css";
import "./frame-by-frame.css";
import "./through-the-lens.css";
import "./directors-cut.css";
import "./first-frame.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const description =
  "Hrithik Syam — Frame by Frame. Media and communication student, content creator, and founder of Zuno Media Management in Kerala, India. Creative strategy, cinematography, advertising, and visual storytelling.";

export const metadata: Metadata = {
  title: {
    default: `${profile.fullName} — Frame by Frame`,
    template: `%s | ${profile.fullName}`,
  },
  description,
  openGraph: {
    title: `${profile.fullName} — Frame by Frame`,
    description,
    type: "website",
    siteName: profile.fullName,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable}`}
    >
      <body id="top">
        <noscript><style>{`.first-frame { display: none !important; }`}</style></noscript>
        <IntroSequence identity={profile.fullName} />
        <a href="#main" className="skip">
          Skip to content
        </a>
        <CinematicDirector />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
