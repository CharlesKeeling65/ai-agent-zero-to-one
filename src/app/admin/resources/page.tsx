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

  useEffect(() => {
    fetch("/api/resources")
      .then((r) => r.json())
      .then(setResources)
      .catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Resources</h1>
        <a href="/admin/resources/new" className="rounded-lg bg-primary-600 px-4 py-2 text-sm text-white hover:bg-primary-500">
          + New Resource
        </a>
      </div>

      {resources.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-12 text-center">
          <p className="text-gray-500">No resources yet. Add your first one!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {resources.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <div>
                <p className="font-medium">{r.title}</p>
                <p className="text-xs text-gray-500">{r.type} · {r.difficulty} · Stage {r.stage}</p>
              </div>
              <button
                onClick={async () => {
                  await fetch(`/api/resources/${r.id}`, { method: "DELETE" });
                  setResources(resources.filter((x) => x.id !== r.id));
                }}
                className="text-red-500 hover:underline text-xs"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
