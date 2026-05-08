import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { LanguageProvider } from "./context/LanguageContext";
import AuthProvider from "./components/AuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fante — The Cinematic Nexus for Anime & Manga",
  description: "Experience anime, manga, and manhwa with futuristic hand-gesture controls. Your senses are the interface on Fante.",
  keywords: ["anime", "manga", "manhwa", "otaku", "streaming", "reader", "gesture control", "fante nexus", "أنمي", "مانجا", "مانهوا"],
  authors: [{ name: "Fante Team" }],
  openGraph: {
    title: "Fante — The Cinematic Nexus",
    description: "The next generation of anime and manga consumption.",
    url: "https://fante.app",
    siteName: "Fante",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-white">
        <AuthProvider>
          <LanguageProvider>
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
