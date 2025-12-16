"use client";

import { useState } from "react";
import { usePosts } from "@/hooks/usePosts";
import Link from "next/link";

export default function BlogList() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const { data, loading, error } = usePosts({
    search,
    page,
    limit: 10,
  });

  if (error) {
    return (
      <p className="text-center text-red-400 py-16">Failed to load posts.</p>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <div className="mx-auto max-w-5xl px-4 py-20 space-y-8">
        {/* Search */}
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search articles..."
          className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />

        {/* Loading */}
        {loading && (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <li
                key={i}
                className="h-28 rounded-lg bg-white/5 animate-pulse"
              />
            ))}
          </ul>
        )}

        {/* Posts */}
        {!loading && (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data?.posts?.map((post: any) => (
              <li
                key={post.id}
                className="group rounded-lg border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
              >
                <h2 className="text-sm font-semibold leading-snug">
                  {post.title}
                </h2>

                <p className="mt-2 text-xs text-slate-300 line-clamp-3">
                  {post.body}
                </p>

                <Link
                  href={`/blogs/${post.id}`}
                  className="mt-3 inline-block text-xs font-medium text-blue-400 group-hover:text-blue-300"
                >
                  Read more →
                </Link>
              </li>
            ))}
          </ul>
        )}

        {/* Pagination */}
        {!loading && data?.posts?.length > 0 && (
          <div className="flex justify-center pt-6">
            <button
              onClick={() => setPage((p) => p + 1)}
              className="rounded-md border border-white/10 bg-white/5 px-6 py-2 text-sm text-white hover:bg-white/10 transition"
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
