"use client";

import { useState, useEffect } from "react";
import { isCompleted } from "@/lib/progress";

interface Concept {
  slug: string;
  title: string;
  stage: number;
  difficulty: string;
}

interface ConceptsGridProps {
  concepts: Concept[];
}

const difficultyColor: Record<string, string> = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-blue-100 text-blue-700",
  advanced: "bg-purple-100 text-purple-700",
};

export default function ConceptsGrid({ concepts }: ConceptsGridProps) {
  const [mounted, setMounted] = useState(false);
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const map: Record<string, boolean> = {};
    concepts.forEach((c) => {
      map[c.slug] = isCompleted("concept", c.slug);
    });
    setCompletedMap(map);
    setMounted(true);

    const handler = () => {
      const updated: Record<string, boolean> = {};
      concepts.forEach((c) => {
        updated[c.slug] = isCompleted("concept", c.slug);
      });
      setCompletedMap(updated);
    };
    window.addEventListener("progress-update", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("progress-update", handler);
      window.removeEventListener("storage", handler);
    };
  }, [concepts]);

  const completedCount = Object.values(completedMap).filter(Boolean).length;
  const totalCount = concepts.length;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <>
      {/* Progress bar */}
      {mounted && (
        <div className="mb-8 rounded-xl border border-gray-200 p-4">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>Learning Progress</span>
            <span>{completedCount}/{totalCount} completed ({pct}%)</span>
          </div>
          <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-primary-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {concepts.map((concept) => (
          <a
            key={concept.slug}
            href={`/concepts/${concept.slug}`}
            className={`rounded-xl border p-5 hover:border-primary-300 hover:shadow-md transition-all ${
              mounted && completedMap[concept.slug]
                ? "border-green-300 bg-green-50"
                : "border-gray-200"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[concept.difficulty]}`}>
                {concept.difficulty}
              </span>
              <span className="text-xs text-gray-400">Stage {concept.stage}</span>
              {mounted && completedMap[concept.slug] && (
                <span className="text-green-600 text-xs">✓</span>
              )}
            </div>
            <h3 className="font-semibold">{concept.title}</h3>
          </a>
        ))}
      </div>
    </>
  );
}
