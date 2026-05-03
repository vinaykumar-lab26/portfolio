import type { Metadata } from "next";
import { Instrument_Serif, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vinay Kumar Thoutam — Software Engineer",
  description:
    "Java backend engineer with 4+ years building scalable APIs, microservices, and PIAM systems with Spring Boot. Hyderabad, India.",
  keywords: [
    "Vinay Kumar Thoutam",
    "Software Engineer",
    "Java Developer",
    "Spring Boot",
    "Microservices",
    "Backend Engineer",
    "Hyderabad",
  ],
  authors: [{ name: "Vinay Kumar Thoutam" }],
  openGraph: {
    title: "Vinay Kumar Thoutam — Software Engineer",
    description:
      "Java backend engineer specializing in scalable APIs and microservices.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${dmSans.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
