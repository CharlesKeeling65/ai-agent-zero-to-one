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

  useEffect(() => {
    fetch("/api/feedback")
      .then((r) => r.json())
      .then(setFeedback)
      .catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">Feedback</h1>

      {feedback.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-12 text-center">
          <p className="text-gray-500">No feedback yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {feedback.map((f) => (
            <div key={f.id} className="rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">
                  {f.name ?? "Anonymous"} {f.email && `(${f.email})`}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(f.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm">{f.message}</p>
              {f.page && (
                <p className="mt-2 text-xs text-gray-400">Page: {f.page}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
