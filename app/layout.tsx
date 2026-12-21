import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FoggyGridBackground from "./components/bg"; 

export const metadata: Metadata = {
  title: "PVC Wall Panels in Ghaziabad | Ahaanwoodworks",

  description:
    "Explore premium PVC wall panels, modern designs and installation services in Ghaziabad.",

  keywords: [
    "PVC wall panels",
    "PVC wall panels service",
    "PVC panels Ghaziabad",
    "PVC wall designs",
    "furniture services",
  ],
};


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

 

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
       <head>
    <meta name="darkreader-lock" />
  </head>
      <body className="min-h-full flex flex-col">
        <FoggyGridBackground>
          {children}
          </FoggyGridBackground>
          </body>
    </html>
  );
}
