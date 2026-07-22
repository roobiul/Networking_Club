import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AiAssistant } from "@/components/ai-assistant";
import { EventsSection } from "@/components/sections/events";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming workshops, seminars, and networking events hosted by the JSTU Networking Club.",
};

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <EventsSection />
      </main>
      <Footer />
      <AiAssistant />
    </>
  );
}