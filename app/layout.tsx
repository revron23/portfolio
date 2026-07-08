import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AmbientBackground } from "@/components/ambient-background";
import { Cursor } from "@/components/cursor";
import { Navbar } from "@/components/navbar";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Raghav Sharma | Machine Learning Engineer",
  description: "Modern machine learning and AI engineering portfolio for Raghav Sharma."
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AmbientBackground />
        <Cursor />
        <Navbar />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
