"use client";

import { useState, useEffect, useCallback } from "react";

interface SearchResult {
  id: string;
  entityType: string;
  entityId: string;
  title: string;
  summary: string;
  difficulty: string;
  type: string;
}

const entityUrl = (r: SearchResult): string => {
  switch (r.entityType) {
    case "concept": return `/concepts`;
    case "practice": return `/practice`;
    case "framework": return `/frameworks`;
    case "application": return `/applications`;
    case "resource": return `/resources`;
    default: return "/";
  }
};

const typeColor: Record<string, string> = {
  concept: "bg-blue-100 text-blue-700",
  practice: "bg-green-100 text-green-700",
  framework: "bg-purple-100 text-purple-700",
  application: "bg-orange-100 text-orange-700",
  resource: "bg-gray-100 text-gray-700",
  tutorial: "bg-yellow-100 text-yellow-700",
  video: "bg-red-100 text-red-700",
  paper: "bg-indigo-100 text-indigo-700",
  github: "bg-gray-100 text-gray-700",
  course: "bg-teal-100 text-teal-700",
};

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  const search = useCallback(async (q: string) => {
    if (q.length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => search(query), 300);
    return () => clearTimeout(timer);
  }, [query, search]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Search</h1>
      <p className="text-gray-600 mb-8">
        Search across concepts, practices, frameworks, applications, and resources.
      </p>

      <div className="relative mb-8">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for concepts, tools, frameworks..."
          className="w-full rounded-xl border border-gray-300 px-4 py-3 pl-10 text-lg focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
          autoFocus
        />
        <svg className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {loading && (
        <p className="text-gray-500 text-center py-8">Searching...</p>
      )}

      {!loading && query.length >= 2 && results.length === 0 && (
        <p className="text-gray-500 text-center py-8">No results found for &ldquo;{query}&rdquo;</p>
      )}

      <div className="space-y-4">
        {results.map((result) => (
          <a
            key={result.id}
            href={entityUrl(result)}
            className="block rounded-xl border border-gray-200 p-5 hover:border-primary-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${typeColor[result.type] || typeColor[result.entityType] || "bg-gray-100 text-gray-700"}`}>
                {result.entityType}
              </span>
              {result.difficulty && (
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${typeColor[result.difficulty] || "bg-gray-100 text-gray-700"}`}>
                  {result.difficulty}
                </span>
              )}
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{result.title}</h3>
            {result.summary && (
              <p className="mt-1 text-sm text-gray-600 line-clamp-2">{result.summary}</p>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
