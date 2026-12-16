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
  title: {
    default: "Geovanne Souza Paes — Software Engineer Java & Angular",
    template: "%s · Geovanne Souza Paes",
  },
  description:
    "Portfólio de Geovanne Souza Paes, desenvolvedor FullStack Java e Angular com mais de 10 anos em software, liderança técnica, observabilidade com Dynatrace e foco em arquitetura e System Design.",
  keywords: [
    "Geovanne Souza Paes",
    "Software Engineer",
    "Desenvolvedor FullStack",
    "Java",
    "Angular",
    "Spring Boot",
    "Dynatrace",
    "System Design",
    "Observabilidade",
  ],
  authors: [{ name: "Geovanne Souza Paes" }],
  creator: "Geovanne Souza Paes",
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    title: "Geovanne Souza Paes — Software Engineer Java & Angular",
    description:
      "Mais de 10 anos em software. Java, Angular, Spring Boot, GCP, Dynatrace, liderança técnica e evolução em arquitetura e observabilidade.",
  },
  twitter: {
    card: "summary",
    title: "Geovanne Souza Paes — Software Engineer Java & Angular",
    description:
      "Portfólio FullStack Java/Angular com foco em arquitetura, confiabilidade e observabilidade.",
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
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
