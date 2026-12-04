// import { Contact } from "@/components/sections/contact"; // PLACEHOLDER: coordinator names/phones in content/home.ts (contactPeople)
// import { Stories } from "@/components/sections/stories"; // PLACEHOLDER: testimonials in content/home.ts (stories)
import { About } from "@/components/sections/about";
import { CtaBand } from "@/components/sections/cta-band";
import { Experience } from "@/components/sections/experience";
import { Faq } from "@/components/sections/faq";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Partners } from "@/components/sections/partners";
import { Prizes } from "@/components/sections/prizes";
import { Process } from "@/components/sections/process";
import { Themes } from "@/components/sections/themes";
import { Videos } from "@/components/sections/videos";
import { Timeline } from "@/components/sections/timeline";
import { Tracks } from "@/components/sections/tracks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Tracks />
      <Prizes />
      <Process />
      <Timeline />
      <Themes />
      <Experience />
      {/* <Stories /> PLACEHOLDER: 6 "[Placeholder]" testimonials. Restore once real quotes are in content/home.ts */}
      <Videos />
      <Partners />
      <Faq />
      <CtaBand />
      {/* <Contact /> PLACEHOLDER: 4 coordinator cards. Restore once real names/phones are in content/home.ts */}
      <Gallery />
    </>
  );
}
