import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "资源库 — AI Agent 从零到一",
  description: "精选教程、视频、论文和 GitHub 项目。",
};

export default function ZhResourcesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">资源库</h1>
      <p className="text-gray-600 mb-8">精选教程、视频、论文和 GitHub 项目，涵盖 AI Agent 开发的各个方面。</p>
      <p className="text-sm text-gray-500 mb-8">
        资源列表从数据库加载。请使用 <code className="bg-gray-100 px-1 rounded">npm run db:seed</code> 初始化数据。
      </p>
      <div className="rounded-xl border border-gray-200 p-8 text-center">
        <p className="text-gray-500">资源页面正在加载中...</p>
        <p className="text-sm text-gray-400 mt-2">请先运行数据库种子脚本以加载资源数据。</p>
      </div>
    </div>
  );
}
