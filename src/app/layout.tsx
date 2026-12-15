import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import InteractiveBackground from "@/components/InteractiveBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vinicius-portifolio.discloud.dev"),
  title: "Vinícius Lima | Backend & Full-Stack Developer",
  description:
    "Portfolio of Vinícius Lima (n0way02): Full-Stack & Backend Developer building C# plugins, Go/Python services, and React/TypeScript web apps.",
  openGraph: {
    title: "Vinícius Lima | Backend & Full-Stack Developer",
    description:
      "Full-Stack & Backend Developer building C# plugins, Go/Python services, and React/TypeScript web apps.",
    url: "https://vinicius-portifolio.discloud.dev",
    siteName: "Vinícius Lima",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#020003] text-[#FEFCFF] antialiased selection:bg-[#272D77]/70">
        <LanguageProvider>
          <InteractiveBackground />
          <SmoothScroll />
          <div className="relative z-10">
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
