import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "TECHNOVISTA — The Campus Comes Alive",
  description:
    "Step through the gates of TECHNOVISTA, the flagship techno-cultural fest. Walk the campus, discover events at the landmarks that host them, and register in seconds.",
  metadataBase: new URL("https://technovista.example.edu"),
  openGraph: {
    title: "TECHNOVISTA — The Campus Comes Alive",
    description: "A virtual campus tour for the flagship techno-cultural fest.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-body bg-void text-fog antialiased">{children}</body>
    </html>
  );
}
