"use client";

const STORAGE_KEY = "ai-agent-progress";

export interface ProgressData {
  completed: Record<string, boolean>; // "concept:what-is-an-agent" => true
  lastUpdated: string;
}

function getProgress(): ProgressData {
  if (typeof window === "undefined") {
    return { completed: {}, lastUpdated: "" };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return { completed: {}, lastUpdated: "" };
}

function saveProgress(data: ProgressData) {
  if (typeof window === "undefined") return;
  data.lastUpdated = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function markCompleted(type: string, slug: string) {
  const data = getProgress();
  data.completed[`${type}:${slug}`] = true;
  saveProgress(data);
}

export function markIncomplete(type: string, slug: string) {
  const data = getProgress();
  delete data.completed[`${type}:${slug}`];
  saveProgress(data);
}

export function isCompleted(type: string, slug: string): boolean {
  const data = getProgress();
  return !!data.completed[`${type}:${slug}`];
}

export function getCompletionCount(type: string, slugs: string[]): number {
  const data = getProgress();
  return slugs.filter((s) => data.completed[`${type}:${s}`]).length;
}

export function getCompletionPercentage(type: string, slugs: string[]): number {
  if (slugs.length === 0) return 0;
  return Math.round((getCompletionCount(type, slugs) / slugs.length) * 100);
}

export function getAllCompleted(): string[] {
  const data = getProgress();
  return Object.keys(data.completed).filter((k) => data.completed[k]);
}

export function clearProgress() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
