import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransitionWipe from "@/components/PageTransitionWipe";

export const metadata: Metadata = {
  title: "Sanoop K Vinu — AI/ML Engineer & Full-Stack Systems Designer",
  description:
    "Artisanal engineering portfolio of Sanoop K Vinu. Applied Machine Learning, Federated Learning, PyTorch, LLMs, and high-craft web systems.",
  keywords: [
    "Sanoop K Vinu",
    "AI Engineer",
    "Machine Learning",
    "Federated Learning",
    "PyTorch",
    "Full-Stack",
    "Bengaluru",
  ],
  authors: [{ name: "Sanoop K Vinu" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased text-[#111111] selection:bg-[#FFD43B] selection:text-[#111111]">
        <SmoothScroll>
          <PageTransitionWipe />
          <Navbar />
          <main className="min-h-screen pt-20">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
