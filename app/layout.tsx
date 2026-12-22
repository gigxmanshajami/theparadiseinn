import type { Metadata } from "next";
import { Playfair_Display, Roboto } from "next/font/google";
import resort from "./data/resort";
import "./globals.css";

const roboto = Roboto({
  weight: "variable",
  subsets: ["latin"],
  variable: "--font-roboto",
});
const playfair = Playfair_Display({
  weight: "variable",
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: `${resort.brand.name} | ${resort.brand.location}`,
  description: resort.brand.description,
  keywords: [
    "The Paradise Inn",
    "Patratu Valley",
    "Jharkhand resort",
    "Patratu Dam",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
