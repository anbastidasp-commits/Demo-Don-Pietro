import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Inter,
  Playfair_Display,
  Lora,
  Poppins,
} from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/providers/Cursor";
import Preloader from "@/components/providers/Preloader";
import ScrollProgress from "@/components/providers/ScrollProgress";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display-f",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://donpietro.pe";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Don Pietro Pizzería — Auténtica masa artesanal | Huancayo",
    template: "%s · Don Pietro Pizzería",
  },
  description:
    "Don Pietro Pizzería te atiende con la calidez que nos caracteriza: pizzas de auténtica masa artesanal e insumos de alta calidad en El Tambo, Huancayo. Bienvenidos a casa.",
  keywords: [
    "pizzería Huancayo",
    "pizza artesanal",
    "Don Pietro",
    "delivery pizza El Tambo",
    "lasagna Huancayo",
  ],
  authors: [{ name: "Don Pietro Pizzería" }],
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: SITE_URL,
    siteName: "Don Pietro Pizzería",
    title: "Don Pietro Pizzería — Auténtica masa artesanal",
    description:
      "Pizzas de auténtica masa artesanal e insumos de alta calidad en Huancayo. Bienvenidos a casa.",
  },
  icons: { icon: "favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#d32f2f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${inter.variable} ${playfair.variable} ${lora.variable} ${poppins.variable}${
        process.env.NEXT_PUBLIC_NO_PRELOAD ? " shot" : ""
      }`}
    >
      <body className="min-h-screen bg-bg text-ink font-sans antialiased">
        {process.env.NEXT_PUBLIC_NO_PRELOAD ? null : <Preloader />}
        <ScrollProgress />
        <Cursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
