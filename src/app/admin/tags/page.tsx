"use client";

import { useState, useEffect } from "react";

interface Tag {
  id: string;
  name: string;
}

export default function AdminTagsPage() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [newTag, setNewTag] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);

  useEffect(() => {
    fetchTags();
  }, []);

  async function fetchTags() {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/tags");
      if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
      const data = await res.json();
      setTags(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load tags");
    } finally {
      setLoading(false);
    }
  }

  const addTag = async () => {
    if (!newTag.trim()) return;
    setAdding(true);
    setAddError(null);

    try {
      const res = await fetch("/api/tags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newTag.trim() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Request failed with status ${res.status}`);
      }
      const tag = await res.json();
      setTags([...tags, tag]);
      setNewTag("");
    } catch (err) {
      setAddError(err instanceof Error ? err.message : "Failed to add tag");
    } finally {
      setAdding(false);
    }
  };

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete tag "${name}"?`)) return;
    try {
      const res = await fetch(`/api/tags/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setTags((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete tag");
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">Tags</h1>

      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={newTag}
          onChange={(e) => setNewTag(e.target.value)}
          placeholder="New tag name..."
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 focus:border-primary-500 focus:outline-none"
          onKeyDown={(e) => e.key === "Enter" && addTag()}
          disabled={adding}
        />
        <button
          onClick={addTag}
          disabled={adding || !newTag.trim()}
          className="rounded-lg bg-primary-600 px-4 py-2 text-white hover:bg-primary-500 disabled:opacity-50"
        >
          {adding ? "Adding..." : "Add"}
        </button>
      </div>

      {addError && (
        <p className="mb-4 text-sm text-red-600">{addError}</p>
      )}

      {loading ? (
        <div className="mt-6 space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-8 w-24 animate-pulse rounded-full bg-gray-100 inline-block mr-2" />
          ))}
        </div>
      ) : error ? (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-700">{error}</p>
          <button onClick={fetchTags} className="mt-3 text-sm text-primary-600 hover:underline">
            Try again
          </button>
        </div>
      ) : tags.length === 0 ? (
        <p className="mt-6 text-gray-500">No tags yet.</p>
      ) : (
        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag.id}
              className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-sm group"
            >
              {tag.name}
              <button
                onClick={() => handleDelete(tag.id, tag.name)}
                className="text-gray-400 hover:text-red-500 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                title={`Delete ${tag.name}`}
              >
                x
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
