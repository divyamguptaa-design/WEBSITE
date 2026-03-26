import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://torkehub.example"),
  title: "TorkeHub | Elevate Your Business Game",
  description:
    "A conversion-focused Web3 business launchpad for founders ready to transform their vision into reality.",
  openGraph: {
    title: "TorkeHub | Elevate Your Business Game",
    description:
      "Launch faster with premium Web3 growth strategy, product support, and a business launch space designed for conversion.",
    type: "website",
    url: "https://torkehub.example",
  },
  twitter: {
    card: "summary_large_image",
    title: "TorkeHub | Elevate Your Business Game",
    description:
      "Premium Web3 business launch support with a cosmic, conversion-focused landing experience.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${manrope.variable} bg-[var(--bg)] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
