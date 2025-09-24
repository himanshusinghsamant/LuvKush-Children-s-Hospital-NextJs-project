import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "LuvKush Children's Hospital - Caring for Little Smiles with Big Hearts",
  description: "Premier pediatric hospital in Surendranagar, Gujarat. Expert doctors, state-of-the-art NICU, emergency care, and child-friendly environment. Book appointment today!",
  keywords: "children hospital, pediatric care, Surendranagar, Gujarat, NICU, emergency care, child doctor, vaccination, pediatric surgery",
  authors: [{ name: "LuvKush Children's Hospital" }],
  openGraph: {
    title: "LuvKush Children's Hospital",
    description: "Caring for Little Smiles with Big Hearts",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} antialiased`}
      >
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
