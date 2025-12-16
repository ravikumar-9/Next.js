"use client";

import { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
};

export default function BlogDetailsPage({ postId }: { postId: string }) {
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Post[]>([]);
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);

        const [postRes, commentsRes] = await Promise.all([
          fetch(`https://dummyjson.com/posts/${postId}`),
          fetch(`https://dummyjson.com/posts/${postId}/comments`),
        ]);

        if (!postRes.ok || !commentsRes.ok) throw new Error();

        const postData = await postRes.json();
        const commentsData = await commentsRes.json();

        setPost(postData);
        setComments(commentsData.comments || []);
        setLikes(postData.reactions.likes);
        setDislikes(postData.reactions.dislikes);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [postId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center text-slate-300">
        Loading article...
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center text-red-400">
        Failed to load article.
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      <article className="mx-auto max-w-3xl px-4 py-20 space-y-10">
        {/* TITLE */}
        <header className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            {post.title}
          </h1>

          {/* META */}
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span>👁 {post.views} views</span>
            <span>👍 {likes}</span>
            <span>👎 {dislikes}</span>
          </div>

          {/* TAGS */}
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {/* CONTENT */}
        <section className="text-sm leading-relaxed text-slate-200">
          {post.body}
        </section>

        {/* ACTIONS */}
        <section className="flex gap-6 border-t border-white/10 pt-6">
          <button
            onClick={() => setLikes((l) => l + 1)}
            className="text-sm text-slate-300 hover:text-white transition"
          >
            👍 Like
          </button>

          <button
            onClick={() => setDislikes((d) => d + 1)}
            className="text-sm text-slate-300 hover:text-white transition"
          >
            👎 Dislike
          </button>
        </section>

        {/* COMMENTS */}
        <section className="space-y-6">
          <h2 className="text-lg font-semibold">
            Comments ({comments.length})
          </h2>

          <ul className="space-y-4">
            {comments.map((comment) => (
              <li
                key={comment.id}
                className="rounded-lg border border-white/10 bg-white/5 p-4"
              >
                {/* <p className="text-xs text-slate-400">User #{comment?.userId}</p> */}
                <p className="mt-1 text-sm text-slate-200">{comment.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
