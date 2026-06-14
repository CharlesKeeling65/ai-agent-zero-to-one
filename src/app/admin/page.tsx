"use client";

import { useState, useEffect } from "react";

interface Counts {
  tutorials: number;
  resources: number;
  tags: number;
  feedback: number;
}

export default function AdminPage() {
  const [counts, setCounts] = useState<Counts>({ tutorials: 0, resources: 0, tags: 0, feedback: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCounts() {
      try {
        const [tutRes, resRes, tagRes, fbRes] = await Promise.allSettled([
          fetch("/api/tutorials"),
          fetch("/api/resources"),
          fetch("/api/tags"),
          fetch("/api/feedback"),
        ]);

        const parse = async (result: PromiseSettledResult<Response>): Promise<number> => {
          if (result.status === "fulfilled" && result.value.ok) {
            const data = await result.value.json();
            return Array.isArray(data) ? data.length : 0;
          }
          return 0;
        };

        setCounts({
          tutorials: await parse(tutRes),
          resources: await parse(resRes),
          tags: await parse(tagRes),
          feedback: await parse(fbRes),
        });
      } catch {
        // Counts stay at 0
      } finally {
        setLoading(false);
      }
    }
    fetchCounts();
  }, []);

  const stats = [
    { label: "Tutorials", value: counts.tutorials, href: "/admin/tutorials", icon: "📝" },
    { label: "Resources", value: counts.resources, href: "/admin/resources", icon: "📚" },
    { label: "Tags", value: counts.tags, href: "/admin/tags", icon: "🏷️" },
    { label: "Feedback", value: counts.feedback, href: "/admin/feedback", icon: "💬" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
        {stats.map((stat) => (
          <a
            key={stat.label}
            href={stat.href}
            className="rounded-xl border border-gray-200 p-6 hover:border-primary-300 transition-all"
          >
            <span className="text-2xl">{stat.icon}</span>
            <p className="mt-2 text-2xl font-bold">
              {loading ? (
                <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-200" />
              ) : (
                stat.value
              )}
            </p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </a>
        ))}
      </div>

      <div className="rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/admin/tutorials/new" className="rounded-lg bg-primary-600 px-4 py-2 text-sm text-white hover:bg-primary-500">
            + New Tutorial
          </a>
          <a href="/admin/resources/new" className="rounded-lg bg-primary-600 px-4 py-2 text-sm text-white hover:bg-primary-500">
            + New Resource
          </a>
          <a href="/admin/feedback" className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50">
            View Feedback
          </a>
        </div>
      </div>
    </div>
  );
}
