import { site } from "@/content/site";
import { storyVideo, interviews, watchUrl } from "@/content/videos";
import { EngineLayer } from "@/components/engine/EngineLayer";
import { Cursor } from "@/components/ui/Cursor";
import { Nav } from "@/components/ui/Nav";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { VideoProvider } from "@/components/ui/VideoModal";
import { Hero } from "@/components/sections/Hero";
import { System } from "@/components/sections/System";
import { Numbers } from "@/components/sections/Numbers";
import { About } from "@/components/sections/About";
import { Film } from "@/components/sections/Film";
import { Approach } from "@/components/sections/Approach";
import { Expertise } from "@/components/sections/Expertise";
import { Markets } from "@/components/sections/Markets";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Podcasts } from "@/components/sections/Podcasts";
import { Instagram } from "@/components/sections/Instagram";
import { Contact } from "@/components/sections/Contact";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.title,
  jobTitle: "Performance Marketer and PPC Specialist",
  description: site.description,
  url: site.url,
  image: `${site.url}/images/hamza-suit-full.webp`,
  knowsAbout: ["Google Ads", "Meta Ads", "Lead Generation", "Conversion Tracking", "Conversion Rate Optimisation", "Google Analytics 4", "Google Tag Manager"],
  sameAs: [site.social.linkedin, site.social.instagram, site.social.youtube].filter(Boolean),
  subjectOf: [storyVideo, ...interviews].map((v) => ({ "@type": "CreativeWork", name: v.title, url: watchUrl(v) })),
};

export default function Home() {
  return (
    <SmoothScroll>
      <VideoProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#about" className="skip">Skip to content</a>
        <div className="drawing-grid" aria-hidden />
        <EngineLayer />
        <Nav />
        <main className="overflow-x-clip">
          <Hero />
          <System />
          <Numbers />
          <About />
          <Film />
          <Approach />
          <Expertise />
          <Markets />
          <CaseStudies />
          <Podcasts />
          <Instagram />
          <Contact />
        </main>
        <Cursor />
      </VideoProvider>
    </SmoothScroll>
  );
}
