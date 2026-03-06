import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "RealTalkProductions Inc | RTP by C-LoS",
  description:
    "RealTalkProductions_Inc (RTP) is an independent multimedia brand by C-LoS — music, sports, gaming, and original entertainment under one platform.",
  keywords: [
    "RealTalkProductions",
    "RTP",
    "C-LoS",
    "music",
    "sports",
    "gaming",
    "entertainment",
    "Miami",
    "hip-hop",
    "streaming",
  ],
  openGraph: {
    title: "RealTalkProductions Inc | RTP by C-LoS",
    description:
      "Independent multimedia brand — music, sports, gaming & entertainment.",
    type: "website",
    images: ["/images/page2_img1_1000x1000.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RealTalkProductions Inc",
    description:
      "Independent multimedia brand — music, sports, gaming & entertainment.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body className={`${inter.className} noise-bg antialiased`}>
        {children}
      </body>
    </html>
  );
}
