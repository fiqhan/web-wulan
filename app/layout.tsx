import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kurnia Wulan Ramadhani — Hadiah Hangat",
  description:
    "Hadiah digital yang hangat, elegan, dan penuh perhatian untuk Kurnia Wulan Ramadhani.",
  openGraph: {
    title: "Kurnia Wulan Ramadhani — Hadiah Hangat",
    description:
      "Hadiah digital yang hangat, elegan, dan penuh perhatian untuk Kurnia Wulan Ramadhani.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
