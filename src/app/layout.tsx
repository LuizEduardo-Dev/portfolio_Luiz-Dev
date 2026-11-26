import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
//import { CustomCursor } from "@/components/ui/customCursor";
import { Navbar } from "@/components/ui/Navbar";
import { LanguageProvider } from "@/context/LanguageContext";
import { BackToTop } from "@/components/ui/BackToTop";
import ParticleBackground from "@/components/animations/ParticleBackground";
import { ScrollIndicator } from "@/components/animations/ScrollIndicator";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio Luiz Eduardo",
  description: "Desenvolvedor Full Stack",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {/* <CustomCursor/> */}
        <LanguageProvider>
          <Navbar />
          <ParticleBackground/>
          <SmoothScroll>
            <ScrollIndicator/>
            <BackToTop/>
            <main>
              {children}
            </main>
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
