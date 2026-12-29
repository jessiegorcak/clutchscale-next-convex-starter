import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_SITE_NAME || "ClutchScale Next.js + Convex Starter",
  description: "Production Next.js App Router + Convex + Clerk + Three.js 3D starter engineered by ClutchScale.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-sky-500/30 selection:text-sky-100">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
