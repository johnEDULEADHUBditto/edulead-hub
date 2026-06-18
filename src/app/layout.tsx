import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "EDULEAD HUB | Especialízate en Brasil sin dejar tu consultorio",
  description:
    "Conectamos odontólogos de LATAM con los mejores programas de especialización en Brasil. En español, sin dejar de trabajar.",
  keywords: [
    "especialización odontológica Brasil",
    "posgrado odontología Brasil",
    "odontólogos LATAM Brasil",
    "especialización dental en español",
    "AOF Brasil",
    "implantología Brasil",
  ],
  openGraph: {
    title: "EDULEAD HUB | Especialízate en Brasil sin dejar tu consultorio",
    description:
      "Conectamos odontólogos de LATAM con los mejores programas de especialización en Brasil. En español, sin dejar de trabajar.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
