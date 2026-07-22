import { Logo } from "@/components/logo";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 -z-10 circuit-bg" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-charcoal/40 via-transparent to-brand-orange/10" />

      <header className="container flex items-center justify-between py-6">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-10 w-10" />
          <span className="font-display text-base font-bold">
            JSTU Networking Club
          </span>
        </Link>
      </header>

      <main className="container flex min-h-[calc(100vh-120px)] items-center justify-center py-10">
        {children}
      </main>
    </div>
  );
}