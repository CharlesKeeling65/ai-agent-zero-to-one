import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "AI Agent Zero to One",
    template: "%s | AI Agent Zero to One",
  },
  description:
    "A structured learning platform for AI Agent development — from zero to building real agents.",
  keywords: [
    "AI Agent",
    "LLM",
    "LangChain",
    "Tutorial",
    "Machine Learning",
    "Agent Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <div className="flex min-h-screen flex-col">
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
