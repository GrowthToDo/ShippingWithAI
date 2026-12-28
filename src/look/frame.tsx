import { Bricolage_Grotesque, Rubik, Rubik_Mono_One } from "next/font/google";
import type { ReactNode } from "react";
import { Footer, Header } from "./ui";
import "./look.css";

// preload is off so a visitor only downloads the fonts of the look in use.
const rubik = Rubik({ variable: "--font-rubik", subsets: ["latin"], display: "swap", preload: false });
const rubikMono = Rubik_Mono_One({ variable: "--font-rubik-mono", weight: "400", subsets: ["latin"], display: "swap", preload: false });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap", preload: false });

export function Frame({ look, children }: { look: "shout" | "prints"; children: ReactNode }) {
  return (
    <div className={`home ${look} ${rubik.variable} ${rubikMono.variable} ${bricolage.variable}`}>
      <Header />
      {children}
      <Footer />
    </div>
  );
}
