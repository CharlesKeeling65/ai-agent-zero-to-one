import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin Dashboard" };

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
        {[
          { label: "Tutorials", value: "—", href: "/admin/tutorials", icon: "📝" },
          { label: "Resources", value: "—", href: "/admin/resources", icon: "📚" },
          { label: "Tags", value: "—", href: "/admin/tags", icon: "🏷️" },
          { label: "Feedback", value: "—", href: "/admin/feedback", icon: "💬" },
        ].map((stat) => (
          <a
            key={stat.label}
            href={stat.href}
            className="rounded-xl border border-gray-200 p-6 hover:border-primary-300 transition-all"
          >
            <span className="text-2xl">{stat.icon}</span>
            <p className="mt-2 text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </a>
        ))}
      </div>

      <div className="rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/admin/tutorials/new" className="rounded-lg bg-primary-600 px-4 py-2 text-sm text-white hover:bg-primary-500">
            + New Tutorial
          </a>
          <a href="/admin/resources/new" className="rounded-lg bg-primary-600 px-4 py-2 text-sm text-white hover:bg-primary-500">
            + New Resource
          </a>
          <a href="/admin/feedback" className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50">
            View Feedback
          </a>
        </div>
      </div>
    </div>
  );
}
