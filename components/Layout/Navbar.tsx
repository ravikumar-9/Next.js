import Link from "next/link";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        {/* Brand */}
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-gray-900"
        >
          First<span className="text-blue-600">Blog</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link
            href="/blogs"
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            Blogs
          </Link>

          <Link
            href="/about"
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            About
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
