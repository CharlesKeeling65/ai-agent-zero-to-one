"use client";

import { useState, useEffect } from "react";
import { isCompleted } from "@/lib/progress";

interface Practice {
  slug: string;
  title: string;
  stage: number;
  difficulty: string;
  desc: string;
  goals: string[];
  topics: string[];
}

interface PracticeListProps {
  practices: Practice[];
}

const difficultyColor: Record<string, string> = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-blue-100 text-blue-700",
  advanced: "bg-purple-100 text-purple-700",
};

export default function PracticeList({ practices }: PracticeListProps) {
  const [mounted, setMounted] = useState(false);
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const map: Record<string, boolean> = {};
    practices.forEach((p) => {
      map[p.slug] = isCompleted("practice", p.slug);
    });
    setCompletedMap(map);
    setMounted(true);

    const handler = () => {
      const updated: Record<string, boolean> = {};
      practices.forEach((p) => {
        updated[p.slug] = isCompleted("practice", p.slug);
      });
      setCompletedMap(updated);
    };
    window.addEventListener("progress-update", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("progress-update", handler);
      window.removeEventListener("storage", handler);
    };
  }, [practices]);

  const completedCount = Object.values(completedMap).filter(Boolean).length;
  const totalCount = practices.length;

  return (
    <>
      {mounted && (
        <div className="mb-8 rounded-xl border border-gray-200 p-4">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>Practice Progress</span>
            <span>{completedCount}/{totalCount} completed</span>
          </div>
          <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-green-500 transition-all duration-300"
              style={{ width: totalCount > 0 ? `${Math.round((completedCount / totalCount) * 100)}%` : "0%" }}
            />
          </div>
        </div>
      )}

      <div className="space-y-6">
        {practices.map((p, i) => (
          <a
            key={p.slug}
            href={`/practice/${p.slug}`}
            className={`block rounded-xl border p-6 hover:border-primary-300 hover:shadow-md transition-all ${
              mounted && completedMap[p.slug]
                ? "border-green-300 bg-green-50"
                : "border-gray-200"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-bold text-sm">
                    {mounted && completedMap[p.slug] ? "✓" : i + 1}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[p.difficulty]}`}>
                    {p.difficulty}
                  </span>
                  <span className="text-xs text-gray-400">Stage {p.stage}</span>
                </div>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{p.desc}</p>
                <div className="mt-4">
                  <p className="text-xs font-medium text-gray-500 mb-1">Learning Goals:</p>
                  <ul className="list-disc ml-4 space-y-0.5">
                    {p.goals.map((g) => (
                      <li key={g} className="text-xs text-gray-600">{g}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.topics.map((t) => (
                <span key={t} className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600">
                  {t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
