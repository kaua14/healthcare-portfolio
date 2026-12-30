import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/newsreader/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kauã Barreto | Healthcare Products",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
