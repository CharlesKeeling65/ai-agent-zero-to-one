import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface MDXContent {
  frontmatter: {
    title: string;
    summary: string;
    difficulty?: string;
    stage?: number;
  };
  content: string;
}

export function getMDXContent(filePath: string): MDXContent | null {
  try {
    const fullPath = path.join(process.cwd(), filePath);
    const raw = fs.readFileSync(fullPath, "utf-8");
    const { data, content } = matter(raw);
    return {
      frontmatter: {
        title: data.title || "",
        summary: data.summary || "",
        difficulty: data.difficulty,
        stage: data.stage,
      },
      content,
    };
  } catch {
    return null;
  }
}

export function getMDXSlugs(dir: string): string[] {
  try {
    const fullPath = path.join(process.cwd(), dir);
    return fs
      .readdirSync(fullPath)
      .filter((f) => f.endsWith(".mdx"))
      .map((f) => f.replace(/\.mdx$/, ""));
  } catch {
    return [];
  }
}
