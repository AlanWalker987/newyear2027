import type { Metadata, Viewport } from "next";
import { StorySession } from "../components/story-session";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/parisienne/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Something Special for You ♡",
  description: "A little surprise made with love.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#100D19",
  viewportFit: "cover",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StorySession>{children}</StorySession>
      </body>
    </html>
  );
}
