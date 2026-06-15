"use client";

import { useState, useEffect } from "react";
import { isCompleted, markCompleted, markIncomplete } from "@/lib/progress";

interface CompletionButtonProps {
  type: string; // "concept" | "practice" etc.
  slug: string;
}

export default function CompletionButton({ type, slug }: CompletionButtonProps) {
  const [completed, setCompleted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCompleted(isCompleted(type, slug));
    setMounted(true);
  }, [type, slug]);

  if (!mounted) {
    return (
      <div className="h-10 w-36 animate-pulse rounded-lg bg-gray-200" />
    );
  }

  const toggle = () => {
    if (completed) {
      markIncomplete(type, slug);
      setCompleted(false);
    } else {
      markCompleted(type, slug);
      setCompleted(true);
    }
  };

  return (
    <button
      onClick={toggle}
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
        completed
          ? "bg-green-100 text-green-700 hover:bg-green-200"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      {completed ? (
        <>
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Completed
        </>
      ) : (
        <>
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Mark Complete
        </>
      )}
    </button>
  );
}
