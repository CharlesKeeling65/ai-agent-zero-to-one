"use client";

import { usePathname } from "next/navigation";

const navItems = {
  en: [
    { href: "/roadmap", label: "Roadmap" },
    { href: "/concepts", label: "Concepts" },
    { href: "/frameworks", label: "Frameworks" },
    { href: "/practice", label: "Practice" },
    { href: "/resources", label: "Resources" },
    { href: "/playground", label: "Playground" },
    { href: "/timeline", label: "Timeline" },
  ],
  zh: [
    { href: "/zh/roadmap", label: "学习路线" },
    { href: "/zh/concepts", label: "核心概念" },
    { href: "/zh/frameworks", label: "框架对比" },
    { href: "/zh/practice", label: "实战练习" },
    { href: "/zh/resources", label: "资源库" },
    { href: "/playground", label: "代码实验" },
    { href: "/timeline", label: "发展脉络" },
  ],
};

export default function Nav() {
  const pathname = usePathname();
  const isZh = pathname.startsWith("/zh");
  const locale = isZh ? "zh" : "en";
  const items = navItems[locale];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href={isZh ? "/zh" : "/"} className="flex items-center gap-2">
          <span className="text-xl font-bold text-primary-600">🤖 AI Agent</span>
          <span className="text-sm text-gray-500">{isZh ? "从零到一" : "Zero to One"}</span>
        </a>
        <div className="hidden md:flex items-center gap-6">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors ${
                pathname === item.href || pathname.startsWith(item.href + "/")
                  ? "text-primary-600 font-semibold"
                  : "text-gray-600 hover:text-primary-600"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a href="/search" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">🔍</a>
          {isZh ? (
            <a href="/" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">EN</a>
          ) : (
            <a href="/zh" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">中文</a>
          )}
          <a href="/admin" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">Admin</a>
        </div>
        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => {
            const menu = document.getElementById("mobile-nav");
            menu?.classList.toggle("hidden");
          }}
          aria-label="Menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
      {/* Mobile nav */}
      <div id="mobile-nav" className="hidden md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-2">
        {items.map((item) => (
          <a key={item.href} href={item.href} className="block text-sm text-gray-600 hover:text-primary-600 py-1">
            {item.label}
          </a>
        ))}
        <div className="flex gap-4 pt-2 border-t border-gray-100 mt-2">
          <a href="/search" className="text-sm text-gray-400">🔍 搜索</a>
          <a href={isZh ? "/" : "/zh"} className="text-sm text-gray-400">{isZh ? "EN" : "中文"}</a>
        </div>
      </div>
    </header>
  );
}
