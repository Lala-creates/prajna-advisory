import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Prajna Advisory | AI Strategy, Governance & Transformation",
    template: "%s | Prajna Advisory",
  },

  description:
    "Prajna Advisory helps organizations identify high-value AI opportunities, strengthen AI governance, improve data foundations, and deliver practical business and technology transformation.",

  keywords: [
    "AI Strategy",
    "AI Governance",
    "Responsible AI",
    "Generative AI",
    "AI Agents",
    "Agentic Workflows",
    "Enterprise Transformation",
    "Business Transformation",
    "Enterprise Data Strategy",
    "AI Consulting",
    "Toronto Consulting",
  ],

  authors: [
    {
      name: "Prajna Advisory Inc.",
    },
  ],

  creator: "Prajna Advisory Inc.",
  publisher: "Prajna Advisory Inc.",

  metadataBase: new URL("https://prajnaadvisory.com"),

  openGraph: {
    title: "Prajna Advisory | Turning AI into Business Value",
    description:
      "Helping organizations identify the right business problems for AI and turn them into practical, governed solutions that deliver measurable value.",
    url: "https://prajnaadvisory.com",
    siteName: "Prajna Advisory",
    locale: "en_CA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Prajna Advisory | Turning AI into Business Value",
    description:
      "AI strategy, governance, data, transformation, AI agents, and practical enterprise AI solutions.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}