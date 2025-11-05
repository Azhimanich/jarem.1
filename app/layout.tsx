import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Jarem - Minuman Herbal Alami untuk Kesehatan Anda",
  description: "Produk minuman herbal berkualitas tinggi, 100% alami, tanpa pengawet, dan bersertifikat halal. Segarkan tubuh dengan khasiat alam Indonesia.",
  keywords: "minuman herbal, jamu, minuman kesehatan, herbal alami, minuman tradisional",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
