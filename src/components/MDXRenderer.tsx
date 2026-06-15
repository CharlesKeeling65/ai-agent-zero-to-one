"use client";

interface MDXRendererProps {
  content: string;
}

// Simple markdown-to-HTML renderer for MDX content
// Supports: headings, lists, tables, blockquotes, code blocks, paragraphs, links, bold, italic
export default function MDXRenderer({ content }: MDXRendererProps) {
  const html = markdownToHtml(content);
  return (
    <div
      className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-primary-600 prose-code:bg-gray-100 prose-code:px-1 prose-code:rounded prose-pre:bg-gray-950 prose-pre:text-gray-100 prose-blockquote:border-primary-500 prose-table:text-sm"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function markdownToHtml(md: string): string {
  let html = md;

  // Code blocks (``` ... ```)
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_match, lang, code) => {
    const escaped = escapeHtml(code.trim());
    return `<pre><code class="language-${lang}">${escaped}</code></pre>`;
  });

  // Inline code
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");

  // Tables
  html = html.replace(
    /(\|.+\|)\n(\|[-| :]+\|)\n((?:\|.+\|\n?)+)/g,
    (_match, headerRow, _separator, bodyRows) => {
      const headers = headerRow
        .split("|")
        .filter((c: string) => c.trim())
        .map((c: string) => `<th class="px-4 py-2 text-left font-semibold">${c.trim()}</th>`)
        .join("");
      const rows = bodyRows
        .trim()
        .split("\n")
        .map((row: string) => {
          const cells = row
            .split("|")
            .filter((c: string) => c.trim())
            .map((c: string) => `<td class="px-4 py-2">${c.trim()}</td>`)
            .join("");
          return `<tr>${cells}</tr>`;
        })
        .join("");
      return `<table class="border-collapse border border-gray-300 my-4"><thead><tr class="bg-gray-50">${headers}</tr></thead><tbody>${rows}</tbody></table>`;
    }
  );

  // Headings
  html = html.replace(/^### (.+)$/gm, '<h3 class="text-xl font-bold mt-8 mb-3">$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2 class="text-2xl font-bold mt-10 mb-4">$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1 class="text-3xl font-bold mt-12 mb-6">$1</h1>');

  // Blockquotes
  html = html.replace(
    /^> (.+)$/gm,
    '<blockquote class="border-l-4 border-primary-500 pl-4 py-2 my-4 bg-gray-50 italic text-gray-700">$1</blockquote>'
  );

  // Unordered lists
  html = html.replace(
    /(^- .+$\n?)+/gm,
    (match) => {
      const items = match
        .trim()
        .split("\n")
        .map((item) => `<li>${item.replace(/^- /, "")}</li>`)
        .join("");
      return `<ul class="list-disc pl-6 my-4 space-y-1">${items}</ul>`;
    }
  );

  // Ordered lists
  html = html.replace(
    /(^\d+\. .+$\n?)+/gm,
    (match) => {
      const items = match
        .trim()
        .split("\n")
        .map((item) => `<li>${item.replace(/^\d+\. /, "")}</li>`)
        .join("");
      return `<ol class="list-decimal pl-6 my-4 space-y-1">${items}</ol>`;
    }
  );

  // Bold and italic
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");

  // Links
  html = html.replace(
    /\[(.+?)\]\((.+?)\)/g,
    '<a href="$2" class="text-primary-600 hover:underline">$1</a>'
  );

  // Horizontal rules
  html = html.replace(/^---$/gm, '<hr class="my-8 border-gray-200" />');

  // Paragraphs (lines not already wrapped in HTML tags)
  html = html.replace(
    /^(?!<[a-zA-Z])((?!^\s*$).+)$/gm,
    '<p class="my-3 leading-relaxed">$1</p>'
  );

  // Clean up empty paragraphs
  html = html.replace(/<p class="my-3 leading-relaxed">\s*<\/p>/g, "");

  return html;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
