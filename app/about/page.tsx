export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* HEADER */}
      <section className="mx-auto max-w-4xl px-4 py-14">
        <h1 className="text-3xl font-bold tracking-tight">About FirstBlog</h1>
        <p className="mt-3 text-base text-slate-300 max-w-2xl">
          FirstBlog is a minimal, read-only blog built to share clear and
          practical knowledge around modern web development.
        </p>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-4xl px-4 pb-16 space-y-8 text-slate-300">
        <div>
          <h2 className="text-lg font-semibold text-white">
            What This Blog Is About
          </h2>
          <p className="mt-2 text-sm leading-relaxed">
            The focus of FirstBlog is on real-world frontend concepts, including
            performance, component design, and best practices in React and
            Next.js.
          </p>
        </div>

        <div className="border-l-2 border-slate-600 pl-4">
          <p className="text-sm leading-relaxed">
            The platform is intentionally kept read-only to provide a clean,
            distraction-free reading experience without unnecessary features.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">
            Technology & Approach
          </h2>
          <p className="mt-2 text-sm leading-relaxed">
            Built using <span className="text-white font-medium">Next.js</span>,
            this blog leverages server components, modern routing, and
            performance-first design principles.
          </p>
        </div>
      </section>
    </main>
  );
}
