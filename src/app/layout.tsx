import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Anavia Flores · Catálogo y pedidos | Floristería en Guatemala",
  description:
    "Ramos de rosas, cajas de flores, girasoles, tulipanes, arreglos y decoración para eventos en Guatemala. Solicita tu cotización en línea.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-[#fffaf7] text-stone-800 antialiased">
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
