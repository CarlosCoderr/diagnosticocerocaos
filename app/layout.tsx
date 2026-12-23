import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ventas para coaches y consultores | Diagnóstico Cero Caos",
  description:
    "Sesión 1 a 1 de 60 a 90 minutos y un manual escrito con la ruta exacta para ordenar tu negocio. S/ 300, con garantía de entrega.",
  icons: {
    icon: { url: "/carlos-coder.svg", type: "image/svg+xml" },
    shortcut: "/carlos-coder.svg",
    apple: "/carlos-coder.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-PE" className={jakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
