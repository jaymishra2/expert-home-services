import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.experthomeservices.in"),
  title: {
    default: "Expert Home Services | Interior Design, Modular Kitchen & Renovation in Pune",
    template: "%s | Expert Home Services",
  },
  description:
    "Expert Home Services offers interior design, modular kitchen, home renovation, furniture repair, furniture assembling, and carpenter contractor services across Pune.",
  keywords: [
    "interior design Pune",
    "modular kitchen Pune",
    "home renovation Pune",
    "furniture repair Pune",
    "furniture assembling Pune",
    "carpenter contractor Pune",
    "expert home services",
    "home renovation services in Pune",
    "modular kitchen designer in Pune",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Expert Home Services",
    description:
      "Professional interior design, modular kitchen, renovation, furniture repair, assembly, and carpentry services in Pune.",
    url: "https://www.experthomeservices.in",
    siteName: "Expert Home Services",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Expert Home Services",
    description:
      "Interior design and home renovation specialists serving homes across Pune.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
