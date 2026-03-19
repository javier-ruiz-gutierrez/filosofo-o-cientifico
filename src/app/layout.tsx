import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Filósofo o Científico - El Juego de las Citas",
  description: "¿Puedes identificar quién dijo esta cita? Un juego interactivo para poner a prueba tus conocimientos sobre filósofos y científicos.",
  keywords: ["filosofía", "ciencia", "juego", "citas", "quiz", "trivia"],
  authors: [{ name: "Filósofo o Científico" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Filósofo o Científico",
    description: "¿Puedes identificar quién dijo esta cita?",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
