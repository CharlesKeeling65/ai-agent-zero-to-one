"use client";

import { useState, useEffect } from "react";
import { getCompletionCount } from "@/lib/progress";

interface ProgressBarProps {
  type: string;
  slugs: string[];
  className?: string;
}

export default function ProgressBar({ type, slugs, className = "" }: ProgressBarProps) {
  const [count, setCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCount(getCompletionCount(type, slugs));
    setMounted(true);

    // Listen for storage changes
    const handler = () => setCount(getCompletionCount(type, slugs));
    window.addEventListener("storage", handler);
    // Custom event for same-tab updates
    window.addEventListener("progress-update", handler);
    return () => {
      window.removeEventListener("storage", handler);
      window.removeEventListener("progress-update", handler);
    };
  }, [type, slugs]);

  if (!mounted) return null;

  const total = slugs.length;
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;

  return (
    <div className={className}>
      <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
        <span>{count}/{total} completed</span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-primary-500 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
