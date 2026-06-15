import type { Metadata } from "next";
import "./globals.css";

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
          <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
              <a href="/" className="flex items-center gap-2">
                <span className="text-xl font-bold text-primary-600">
                  🤖 AI Agent
                </span>
                <span className="text-sm text-gray-500">Zero to One</span>
              </a>
              <div className="hidden md:flex items-center gap-6">
                <a
                  href="/roadmap"
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  Roadmap
                </a>
                <a
                  href="/concepts"
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  Concepts
                </a>
                <a
                  href="/frameworks"
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  Frameworks
                </a>
                <a
                  href="/practice"
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  Practice
                </a>
                <a
                  href="/resources"
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  Resources
                </a>
                <a
                  href="/playground"
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  Playground
                </a>
                <a
                  href="/timeline"
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  Timeline
                </a>
                <a
                  href="/search"
                  className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
                >
                  🔍
                </a>
                <a
                  href="/zh"
                  className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
                >
                  中文
                </a>
                <a
                  href="/admin"
                  className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
                >
                  Admin
                </a>
              </div>
            </nav>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-gray-200 bg-gray-50">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
              <p className="text-center text-sm text-gray-500">
                AI Agent Zero to One — Open Source Learning Platform
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
