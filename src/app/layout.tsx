import type { Metadata, Viewport } from "next";
import { Anton, JetBrains_Mono, Work_Sans } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
});

const workSans = Work_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Charlee · Mecánica y Refaccionaria · General Escobedo, N.L.",
  description: "Charlee: taller mecánico y refaccionaria en General Escobedo, Nuevo León. Diagnóstico honesto, refacciones correctas y atención por WhatsApp.",
};

export const viewport: Viewport = {
  themeColor: "#18181A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${anton.variable} ${jetbrainsMono.variable} ${workSans.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
