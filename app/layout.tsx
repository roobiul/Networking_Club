import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const siteUrl = "https://jstu-networking.club";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "JSTU Networking Club — Connect · Learn · Build · Innovate",
    template: "%s · JSTU Networking Club",
  },
  description:
    "Official JSTU Networking Club — workshops, learning hubs, events, and a community of student network engineers.",
  keywords: [
    "JSTU",
    "Networking Club",
    "Cisco",
    "MikroTik",
    "CCNA",
    "Cyber Security",
    "Bangladesh",
  ],
  authors: [{ name: "JSTU Networking Club" }],
  creator: "JSTU Networking Club",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "JSTU Networking Club",
    title: "JSTU Networking Club",
    description:
      "Connect. Learn. Build. Innovate. The official home of JSTU Networking Club.",
  },
  twitter: {
    card: "summary_large_image",
    title: "JSTU Networking Club",
    description:
      "Connect. Learn. Build. Innovate. The official home of JSTU Networking Club.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1117" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var resolved = stored || (prefersDark ? 'dark' : 'light');
    if (resolved === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          storageKey="theme"
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-center" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}