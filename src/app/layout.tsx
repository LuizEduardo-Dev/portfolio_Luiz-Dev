import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/ui/Navbar";
import { LanguageProvider } from "@/context/LanguageContext";
import { BackToTop } from "@/components/ui/BackToTop";
import { ScrollIndicator } from "@/components/animations/ScrollIndicator";
import { SITE_META, SITE_URL } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_META.title,
    template: `%s | ${SITE_META.name}`,
  },
  description: SITE_META.description,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: SITE_META.locale,
    url: SITE_URL,
    title: SITE_META.title,
    description: SITE_META.description,
    siteName: SITE_META.name,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.title,
    description: SITE_META.description,
  },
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
        <LanguageProvider>
          <CustomCursor />
          <SmoothScroll>
            <Navbar />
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
