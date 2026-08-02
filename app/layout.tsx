import type { Metadata } from "next";
import { Frank_Ruhl_Libre, Assistant } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import StickyMobileCTA from "@/components/ui/StickyMobileCTA";

const displayFont = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Assistant({
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://villa-north.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "וילה נורת' | וילת יוקרה להשכרה בצפון הארץ",
  description:
    "וילה יוקרתית לעד 30 אורחים בצפון הארץ, עם 8 סוויטות פרטיות, בריכה, ג'קוזי ונוף בלתי נשכח. בדקו זמינות עוד היום.",
  openGraph: {
    title: "וילה נורת' | וילת יוקרה להשכרה בצפון הארץ",
    description:
      "וילה יוקרתית לעד 30 אורחים בצפון הארץ, עם 8 סוויטות פרטיות, בריכה, ג'קוזי ונוף בלתי נשכח.",
    url: siteUrl,
    siteName: "VILLA NORTH",
    locale: "he_IL",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${displayFont.variable} ${bodyFont.variable}`}
    >
      <body className="bg-background text-cream antialiased">
        {children}
        <WhatsAppButton />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
