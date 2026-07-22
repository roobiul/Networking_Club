import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AiAssistant } from "@/components/ai-assistant";
import { AboutSection } from "@/components/sections/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the JSTU Networking Club — our mission, vision, values, and what we have built.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <AboutSection />
      </main>
      <Footer />
      <AiAssistant />
    </>
  );
}