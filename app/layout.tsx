
import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";


// Heading font
const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Body font
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Default website SEO metadata
export const metadata: Metadata = {
  title: {
    default: "Dago Ali | Academic Portfolio",
    template: "%s | Dago Ali",
  },
  description:
    "Academic portfolio of Dago Ali, Director of the University Language Centre at Jamhuriya University of Science and Technology, Mogadishu.",
};

// Shared layout for all pages
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <html lang="en" data-scroll-behavior="smooth" className={`${dmSerif.variable} ${inter.variable}`} >      
    <body>
        <Header />
        <Navigation />
        {/* <ProfileHero /> */}
        {children}
        <Footer />
      </body>
    </html>
  );
}
