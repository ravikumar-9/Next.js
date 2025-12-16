import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* HERO */}
      <section className="mx-auto max-w-5xl px-4 py-24">
        <p className="text-sm text-slate-400 tracking-wide uppercase">
          Welcome to FirstBlog
        </p>

        <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
          Thoughts on Modern
          <br />
          Web Development
        </h1>

        <p className="mt-6 max-w-xl text-base text-slate-300">
          Explore carefully written articles about frontend architecture,
          performance, and best practices using React and Next.js.
        </p>

        <div className="mt-8 flex gap-4">
          <Link
            href="/blogs"
            className="rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold hover:bg-blue-700 transition"
          >
            Browse Articles
          </Link>

          <Link
            href="/about"
            className="px-6 py-3 text-sm font-semibold text-slate-300 hover:text-white transition"
          >
            About the Blog →
          </Link>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="mx-auto max-w-5xl px-4">
        <div className="h-px bg-white/10" />
      </div>

      {/* LATEST POSTS */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-xl font-semibold">Latest Articles</h2>

        <div className="mt-8 space-y-6">
          {[1, 2, 3]?.map((item) => (
            <article
              key={item}
              className="rounded-lg border border-white/10 p-5 hover:bg-white/5 transition"
            >
              <h3 className="text-lg font-medium">
                Understanding Modern Web Development
              </h3>

              <p className="mt-2 text-sm text-slate-300 max-w-2xl">
                A deep dive into how modern frontend applications are structured
                for scalability and performance.
              </p>

              <Link
                href="/blogs"
                className="mt-3 inline-block text-sm text-blue-400 hover:text-blue-300"
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="mx-auto max-w-5xl px-4 pb-20">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-semibold">Content First</h3>
            <p className="mt-2 text-sm text-slate-300">
              No noise, no distractions — just high-quality articles.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Built for Performance</h3>
            <p className="mt-2 text-sm text-slate-300">
              Server-rendered pages optimized for speed and SEO.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Developer Focused</h3>
            <p className="mt-2 text-sm text-slate-300">
              Real-world insights from practical frontend experience.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
