import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dealer Daihatsu Rinto | Promo Mobil Daihatsu Terbaru & Harga Terbaik",
  description: "Rinto Sales Resmi Daihatsu. Dapatkan promo mobil Daihatsu terbaru, harga terbaik, cicilan ringan, dan pelayanan terpercaya. Hubungi 081393302449 sekarang!",
  keywords: ["Daihatsu", "Dealer Daihatsu", "Sales Daihatsu", "Harga Mobil Daihatsu", "Promo Daihatsu", "Rinto Daihatsu"],
  authors: [{ name: "Rinto Sales Daihatsu" }],
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Dealer Daihatsu Rinto | Promo Mobil Daihatsu Terbaru & Harga Terbaik",
    description: "Rinto Sales Resmi Daihatsu. Dapatkan promo mobil Daihatsu terbaru, harga terbaik, cicilan ringan, dan pelayanan terpercaya.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dealer Daihatsu Rinto | Promo Mobil Daihatsu Terbaru & Harga Terbaik",
    description: "Rinto Sales Resmi Daihatsu. Dapatkan promo mobil Daihatsu terbaru, harga terbaik, cicilan ringan, dan pelayanan terpercaya.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
