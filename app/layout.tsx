import type { Metadata } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hindi",
});

export const metadata: Metadata = {
  title: "Göbekli Tepe – Woh Mandir Jo Itihas Ki Seedi Tod Deta Hai",
  description: "12,000 saal purani duniya ki sabse mysterious sacred site ki kahani",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className={`${notoSansDevanagari.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
