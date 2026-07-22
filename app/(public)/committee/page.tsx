import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AiAssistant } from "@/components/ai-assistant";
import { CommitteeSection } from "@/components/sections/committee";

export const metadata: Metadata = {
  title: "Committee",
  description:
    "Meet the student volunteers who plan, run, and grow the JSTU Networking Club.",
};

export default function CommitteePage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <CommitteeSection />
      </main>
      <Footer />
      <AiAssistant />
    </>
  );
}