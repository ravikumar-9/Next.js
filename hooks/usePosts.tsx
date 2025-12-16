// hooks/usePosts.ts
"use client";

import { useEffect, useState } from "react";
import { postsFilters } from "@/types/posts";

export const usePosts = (filters: postsFilters) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // services/posts.ts
  const fetchPosts = async (filters: postsFilters) => {
    const params = new URLSearchParams();

    if (filters.search) params.append("q", filters.search);
    if (filters.page) params.append("skip", String((filters.page - 1) * 10));
    if (filters.limit) params.append("limit", String(filters.limit));

    const res = await fetch(`https://dummyjson.com/posts?${params.toString()}`);

    if (!res.ok) throw new Error("Failed to fetch posts");

    return res.json();
  };

  useEffect(() => {
    let ignore = false;

    const loadPosts = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchPosts(filters);
        if (!ignore) setData(result);
      } catch (err) {
        if (!ignore) setError("Something went wrong");
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadPosts();

    return () => {
      ignore = true;
    };
  }, [filters.search, filters.page, filters.limit]);

  return { data, loading, error };
};
