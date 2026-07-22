import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AiAssistant } from "@/components/ai-assistant";
import { ContactSection } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to the JSTU Networking Club for partnerships, queries, or to join the community.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <ContactSection />
      </main>
      <Footer />
      <AiAssistant />
    </>
  );
}