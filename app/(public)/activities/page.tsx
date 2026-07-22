import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AiAssistant } from "@/components/ai-assistant";
import { ActivitiesSection } from "@/components/sections/activities";

export const metadata: Metadata = {
  title: "Activities",
  description:
    "Workshops, CTFs, router labs, subnetting practice, industrial visits, and community sessions — what we do at the JSTU Networking Club.",
};

export default function ActivitiesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <ActivitiesSection />
      </main>
      <Footer />
      <AiAssistant />
    </>
  );
}