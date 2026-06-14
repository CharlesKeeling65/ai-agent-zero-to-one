"use client";

import { useState, useEffect } from "react";

interface Feedback {
  id: string;
  name: string | null;
  email: string | null;
  message: string;
  page: string | null;
  createdAt: string;
  resolved: boolean;
}

export default function AdminFeedbackPage() {
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [resolvingId, setResolvingId] = useState<string | null>(null);

  useEffect(() => {
    fetchFeedback();
  }, []);

  async function fetchFeedback() {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/feedback");
      if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
      const data = await res.json();
      setFeedback(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load feedback");
    } finally {
      setLoading(false);
    }
  }

  async function handleResolve(id: string) {
    try {
      setResolvingId(id);
      const res = await fetch(`/api/feedback/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resolved: true }),
      });
      if (!res.ok) throw new Error("Failed to resolve");
      setFeedback((prev) =>
        prev.map((f) => (f.id === id ? { ...f, resolved: true } : f))
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to resolve feedback");
    } finally {
      setResolvingId(null);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this feedback?")) return;
    try {
      const res = await fetch(`/api/feedback/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setFeedback((prev) => prev.filter((f) => f.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  }

  const unresolved = feedback.filter((f) => !f.resolved);
  const resolved = feedback.filter((f) => f.resolved);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Feedback</h1>
      <p className="text-gray-500 mb-8">
        {loading ? "Loading..." : `${unresolved.length} unresolved, ${resolved.length} resolved`}
      </p>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-xl bg-gray-100" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-700">{error}</p>
          <button onClick={fetchFeedback} className="mt-3 text-sm text-primary-600 hover:underline">
            Try again
          </button>
        </div>
      ) : feedback.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-12 text-center">
          <p className="text-gray-500">No feedback yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Unresolved first */}
          {unresolved.length > 0 && (
            <div>
              <h2 className="text-sm font-medium text-gray-500 mb-3">Unresolved</h2>
              <div className="space-y-3">
                {unresolved.map((f) => (
                  <FeedbackCard
                    key={f.id}
                    feedback={f}
                    onResolve={handleResolve}
                    onDelete={handleDelete}
                    resolving={resolvingId === f.id}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Resolved */}
          {resolved.length > 0 && (
            <div className="mt-8">
              <h2 className="text-sm font-medium text-gray-500 mb-3">Resolved</h2>
              <div className="space-y-3 opacity-60">
                {resolved.map((f) => (
                  <FeedbackCard
                    key={f.id}
                    feedback={f}
                    onResolve={handleResolve}
                    onDelete={handleDelete}
                    resolving={resolvingId === f.id}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeedbackCard({
  feedback: f,
  onResolve,
  onDelete,
  resolving,
}: {
  feedback: Feedback;
  onResolve: (id: string) => void;
  onDelete: (id: string) => void;
  resolving: boolean;
}) {
  return (
    <div className={`rounded-xl border p-5 ${f.resolved ? "border-gray-200 bg-gray-50" : "border-gray-200 bg-white"}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">
            {f.name ?? "Anonymous"}
          </span>
          {f.email && (
            <span className="text-xs text-gray-400">({f.email})</span>
          )}
          {f.resolved && (
            <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">Resolved</span>
          )}
        </div>
        <span className="text-xs text-gray-400">
          {new Date(f.createdAt).toLocaleDateString()}
        </span>
      </div>
      <p className="text-sm text-gray-700">{f.message}</p>
      {f.page && (
        <p className="mt-2 text-xs text-gray-400">Page: {f.page}</p>
      )}
      <div className="mt-3 flex gap-3">
        {!f.resolved && (
          <button
            onClick={() => onResolve(f.id)}
            disabled={resolving}
            className="text-xs text-green-600 hover:underline disabled:opacity-50"
          >
            {resolving ? "Resolving..." : "Mark Resolved"}
          </button>
        )}
        <button
          onClick={() => onDelete(f.id)}
          className="text-xs text-red-500 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
