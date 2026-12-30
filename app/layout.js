import "@fontsource/newsreader/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";

export const metadata = {
  title: "Kauã Barreto | Healthcare Products",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
