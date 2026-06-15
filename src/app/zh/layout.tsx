import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: {
    default: "AI Agent 从零到一",
    template: "%s | AI Agent 从零到一",
  },
  description:
    "一个结构化的 AI Agent 开发学习平台 —— 从零基础到构建真实的智能体。",
};

export default function ZhLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
              <a href="/zh" className="flex items-center gap-2">
                <span className="text-xl font-bold text-primary-600">
                  🤖 AI Agent
                </span>
                <span className="text-sm text-gray-500">从零到一</span>
              </a>
              <div className="hidden md:flex items-center gap-6">
                <a href="/zh/roadmap" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                  学习路线
                </a>
                <a href="/zh/concepts" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                  核心概念
                </a>
                <a href="/zh/frameworks" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                  框架对比
                </a>
                <a href="/zh/practice" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                  实战练习
                </a>
                <a href="/zh/resources" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                  资源库
                </a>
                <a href="/search" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
                  搜索
                </a>
                <a href="/" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
                  EN
                </a>
              </div>
            </nav>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-gray-200 bg-gray-50">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
              <p className="text-center text-sm text-gray-500">
                AI Agent 从零到一 —— 开源学习平台
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
