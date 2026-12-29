import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { ZunoProcess } from "@/components/sections/ZunoProcess";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { PublishedWork } from "@/components/sections/PublishedWork";
import { CreativeControlRoom } from "@/components/sections/CreativeControlRoom";
import { Contact } from "@/components/sections/Contact";

import { EditorialMotion } from "@/components/cinematic/EditorialMotion";

export default function Home() {
  return (
    <>
      <EditorialMotion />
      <Hero />
      <About />
      <Experience />
      <ZunoProcess />
      <SelectedWork />
      <PublishedWork />
      <CreativeControlRoom />
      <Contact />
    </>
  );
}
