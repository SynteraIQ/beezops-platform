import type { Metadata } from "next";
import type { ReactNode } from "react";
import { brand } from "../content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: `${brand.name} | ${brand.tagline}`,
  description: brand.description,
  openGraph: {
    title: `${brand.name} | ${brand.tagline}`,
    description: brand.description,
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
