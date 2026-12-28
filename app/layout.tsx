import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import BarraLateral from "@/components/BarraLateral";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "Arquitetura Simplificada",
  description: "Arquitetura de software ensinada de graça, com diagramas animados e código aberto.",
};

// Aplica o tema antes da hidratação para não piscar. Padrão: escuro.
const themeScript = `try{document.documentElement.classList.toggle('dark',localStorage.getItem('theme')!=='light')}catch(e){document.documentElement.classList.add('dark')}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geist.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-primary selection:text-primary-foreground">
        <Header />
        <div className="flex">
          <BarraLateral />
          <div className="min-w-0 flex-1 pb-20 md:pb-0">
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
