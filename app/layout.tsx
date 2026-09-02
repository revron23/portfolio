import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import { Navbar } from "@/components/navbar";
import "@/styles/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Raghav Sharma | AI/ML Portfolio",
  description: "Machine learning portfolio of Raghav Sharma, focused on NLP, predictive analytics, computer vision, and dashboard-driven ML systems.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
