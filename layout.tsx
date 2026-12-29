import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CINEMAGIC | O cinema tem sua magia",
  description: "Descubra filmes, registre suas críticas e compartilhe sua paixão pelo cinema.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
