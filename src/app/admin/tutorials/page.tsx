"use client";

import { useState, useEffect } from "react";

interface Tutorial {
  id: string;
  title: string;
  slug: string;
  stage: string;
  difficulty: string;
  published: boolean;
  createdAt: string;
}

export default function AdminTutorialsPage() {
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchTutorials();
  }, []);

  async function fetchTutorials() {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/tutorials");
      if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
      const data = await res.json();
      setTutorials(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load tutorials");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this tutorial?")) return;
    try {
      setDeletingId(id);
      const res = await fetch(`/api/tutorials/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setTutorials((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Tutorials</h1>
        <a href="/admin/tutorials/new" className="rounded-lg bg-primary-600 px-4 py-2 text-sm text-white hover:bg-primary-500">
          + New Tutorial
        </a>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 animate-pulse rounded-lg bg-gray-100" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-700">{error}</p>
          <button onClick={fetchTutorials} className="mt-3 text-sm text-primary-600 hover:underline">
            Try again
          </button>
        </div>
      ) : tutorials.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-12 text-center">
          <p className="text-gray-500">No tutorials yet. Create your first one!</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="p-3 text-left">Title</th>
                <th className="p-3 text-left">Stage</th>
                <th className="p-3 text-left">Difficulty</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tutorials.map((t) => (
                <tr key={t.id} className="border-b border-gray-100">
                  <td className="p-3 font-medium">{t.title}</td>
                  <td className="p-3 text-gray-500">{t.stage}</td>
                  <td className="p-3 text-gray-500">{t.difficulty}</td>
                  <td className="p-3">
                    <span className={t.published ? "text-green-600" : "text-gray-400"}>
                      {t.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => handleDelete(t.id)}
                      disabled={deletingId === t.id}
                      className="text-red-500 hover:underline text-xs disabled:opacity-50"
                    >
                      {deletingId === t.id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
