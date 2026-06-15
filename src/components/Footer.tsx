"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isZh = pathname.startsWith("/zh");

  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-gray-500">
          {isZh
            ? "AI Agent 从零到一 —— 开源学习平台"
            : "AI Agent Zero to One — Open Source Learning Platform"}
        </p>
      </div>
    </footer>
  );
}
