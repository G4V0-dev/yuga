import type { Metadata } from "next";
import localFont from "next/font/local";
import { CarritoProvider } from "@/components/carrito/carrito-provider";
import { FavoritosProvider } from "@/components/favoritos/favoritos-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./globals.css";

const fraunces = localFont({
  src: "../fonts/fraunces-latin-var.woff2",
  variable: "--font-fraunces",
  display: "swap",
  weight: "100 900",
  adjustFontFallback: "Times New Roman"
});

const inter = localFont({
  src: "../fonts/inter-latin-var.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
  adjustFontFallback: "Arial"
});

export const metadata: Metadata = {
  title: {
    default: "Yuga · Boutique de lana",
    template: "%s · Yuga"
  },
  description:
    "Bufandas, sacos, gorros, pantuflas y adornos tejidos a mano en Colombia. Lana natural, oficio y abrigo para todos los días.",
  keywords: ["lana", "tejidos", "boutique", "Colombia", "bufandas", "sacos", "gorros"],
  openGraph: {
    title: "Yuga · Boutique de lana",
    description: "Prendas tejidas a mano en pequeños talleres de Colombia.",
    locale: "es_CO",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <CarritoProvider>
          <FavoritosProvider>
            <a
              href="#contenido"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-tinta focus:px-5 focus:py-3 focus:text-sm focus:text-crema"
            >
              Saltar al contenido
            </a>
            <Header />
            <main id="contenido">{children}</main>
            <Footer />
          </FavoritosProvider>
        </CarritoProvider>
      </body>
    </html>
  );
}
