"use client";

import { useState, useEffect } from "react";

interface Tag {
  id: string;
  name: string;
}

export default function AdminTagsPage() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [newTag, setNewTag] = useState("");

  useEffect(() => {
    fetch("/api/tags")
      .then((r) => r.json())
      .then(setTags)
      .catch(() => {});
  }, []);

  const addTag = async () => {
    if (!newTag.trim()) return;
    const res = await fetch("/api/tags", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newTag.trim() }),
    });
    if (res.ok) {
      const tag = await res.json();
      setTags([...tags, tag]);
      setNewTag("");
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">Tags</h1>

      <div className="flex gap-2 mb-8">
        <input
          type="text"
          value={newTag}
          onChange={(e) => setNewTag(e.target.value)}
          placeholder="New tag name..."
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2"
          onKeyDown={(e) => e.key === "Enter" && addTag()}
        />
        <button onClick={addTag} className="rounded-lg bg-primary-600 px-4 py-2 text-white hover:bg-primary-500">
          Add
        </button>
      </div>

      {tags.length === 0 ? (
        <p className="text-gray-500">No tags yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag.id} className="rounded-full bg-gray-100 px-3 py-1 text-sm">
              {tag.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
