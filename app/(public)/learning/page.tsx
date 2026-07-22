import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AiAssistant } from "@/components/ai-assistant";
import { LearningSection } from "@/components/sections/learning";

export const metadata: Metadata = {
  title: "Learning Hub",
  description:
    "Interactive 3D device lab — explore routers, switches, firewalls, and rack gear with per-port guides and practice labs.",
};

export default function LearningPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <LearningSection />
      </main>
      <Footer />
      <AiAssistant />
    </>
  );
}