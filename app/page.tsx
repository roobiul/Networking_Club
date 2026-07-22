import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AiAssistant } from "@/components/ai-assistant";
import { Hero } from "@/components/hero/hero";
import { AboutSection } from "@/components/sections/about";
import { ActivitiesSection } from "@/components/sections/activities";
import { LearningSection } from "@/components/sections/learning";
import { CommitteeSection } from "@/components/sections/committee";
import { EventsSection } from "@/components/sections/events";
import { GallerySection } from "@/components/sections/gallery";
import { NoticeSection } from "@/components/sections/notice";
import { ContactSection } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <AboutSection />
        <ActivitiesSection />
        <LearningSection />
        <CommitteeSection />
        <EventsSection />
        <GallerySection />
        <NoticeSection />
        <ContactSection />
      </main>
      <Footer />
      <AiAssistant />
    </>
  );
}