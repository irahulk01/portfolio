import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/400.css";
import "lenis/dist/lenis.css";
import "./style.scss";
import { DepthProvider } from "../components/Depth";
import { profile } from "./data";
import { Header, Footer } from "../components/Shell";

export const metadata = {
  title: {
    default: profile.name + " — " + profile.headline,
    template: "%s · " + profile.name,
  },
  description:
    "Software engineer in Kolkata building data-intensive applications with React, TypeScript and Next.js.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <DepthProvider>
          <Header />
          {children}
          <Footer />
        </DepthProvider>
      </body>
    </html>
  );
}
