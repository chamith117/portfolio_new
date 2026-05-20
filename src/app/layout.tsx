import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chamith Perera | AI, QA & Full-Stack Developer Portfolio",
  description: "Portfolio of Chamith Perera - Aspiring IT professional specializing in QA, Business Analysis, Machine Learning, Generative AI, and Full-Stack Development.",
  keywords: ["Chamith Perera", "Software Engineer Portfolio", "QA Analyst Sri Lanka", "Business Analyst", "Machine Learning Engineer", "Generative AI", "Agentic AI", "Full-Stack Developer"],
  authors: [{ name: "Chamith Perera" }],
  openGraph: {
    title: "Chamith Perera | AI, QA & Full-Stack Developer Portfolio",
    description: "Portfolio of Chamith Perera - Aspiring IT professional specializing in QA, Business Analysis, Machine Learning, Generative AI, and Full-Stack Development.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
