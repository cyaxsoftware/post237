import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "American Legion Post 237 · Pleasanton, California",
    template: "%s · American Legion Post 237",
  },
  description:
    "American Legion Post 237 serves veterans, families and neighbors in Pleasanton and the Tri-Valley. Visit, join, get help, find events and programs, or donate.",
};

export const viewport: Viewport = {
  themeColor: "#071f32",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
