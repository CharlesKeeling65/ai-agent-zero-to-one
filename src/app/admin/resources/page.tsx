"use client";

import { useState, useEffect } from "react";

interface Resource {
  id: string;
  title: string;
  url: string;
  type: string;
  difficulty: string;
  stage: string;
  published: boolean;
}

export default function AdminResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchResources();
  }, []);

  async function fetchResources() {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/resources");
      if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
      const data = await res.json();
      setResources(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load resources");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this resource?")) return;
    try {
      setDeletingId(id);
      const res = await fetch(`/api/resources/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setResources((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Resources</h1>
        <a href="/admin/resources/new" className="rounded-lg bg-primary-600 px-4 py-2 text-sm text-white hover:bg-primary-500">
          + New Resource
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
          <button onClick={fetchResources} className="mt-3 text-sm text-primary-600 hover:underline">
            Try again
          </button>
        </div>
      ) : resources.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-12 text-center">
          <p className="text-gray-500">No resources yet. Add your first one!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {resources.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{r.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500">{r.type}</span>
                  <span className="text-xs text-gray-300">|</span>
                  <span className="text-xs text-gray-500">{r.difficulty}</span>
                  <span className="text-xs text-gray-300">|</span>
                  <span className="text-xs text-gray-500">Stage {r.stage}</span>
                  <span className="text-xs text-gray-300">|</span>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary-600 hover:underline truncate max-w-[200px]">
                    {r.url}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleDelete(r.id)}
                disabled={deletingId === r.id}
                className="ml-4 text-red-500 hover:underline text-xs disabled:opacity-50 shrink-0"
              >
                {deletingId === r.id ? "Deleting..." : "Delete"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
