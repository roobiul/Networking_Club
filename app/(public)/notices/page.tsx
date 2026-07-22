import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AiAssistant } from "@/components/ai-assistant";
import { NoticeSection } from "@/components/sections/notice";

export const metadata: Metadata = {
  title: "Notice Board",
  description:
    "Latest announcements, opportunities, and updates from the JSTU Networking Club.",
};

export default function NoticesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <NoticeSection />
      </main>
      <Footer />
      <AiAssistant />
    </>
  );
}