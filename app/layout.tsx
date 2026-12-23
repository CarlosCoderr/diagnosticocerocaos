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
    "¿Tienes audiencia pero vendes de casualidad? Ordeno tu oferta, tu camino de compra y tu pauta. Empieza con el Diagnóstico Cero Caos de S/ 300.",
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
