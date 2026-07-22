import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AiAssistant } from "@/components/ai-assistant";
import { GallerySection } from "@/components/sections/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Highlights from workshops, events, and community gatherings of the JSTU Networking Club.",
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <GallerySection />
      </main>
      <Footer />
      <AiAssistant />
    </>
  );
}