import type { Metadata } from "next";
import ResourceList from "./ResourceList";

export const metadata: Metadata = {
  title: "Resource Library",
  description: "Curated tutorials, videos, papers, and projects for AI Agent learning",
};

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Resource Library</h1>
      <p className="text-gray-600 mb-8">
        37 curated tutorials, documentation, papers, courses, and open-source projects for AI Agent learning.
      </p>
      <ResourceList />
    </div>
  );
}
