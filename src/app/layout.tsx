import type { Metadata } from "next";
import { Give_You_Glory, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const giveYouGlory = Give_You_Glory({
  variable: "--font-give-you-glory",
  subsets: ["latin"],
  weight: "400",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Ooh Butter! — Good food. Brighter days.",
  description:
    "Ooh Butter is Imke Bekker's cookbook and journal of complete tables: menus planned calmly, cooked generously, and made to be shared.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${giveYouGlory.variable} ${poppins.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
