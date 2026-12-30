import type { ReactNode } from "react";
import "@fontsource/newsreader/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
