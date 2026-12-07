import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0B0D12]/90 px-6 py-5 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">

        {/* Logo / Identity */}
        <Link
          to="/"
          className="text-lg font-bold tracking-tight text-white"
        >
          Bandile Magwaza
          <span className="text-purple-500">.</span>
        </Link>

        {/* Navigation */}
        <div className="flex flex-wrap items-center gap-5 text-sm text-gray-400 md:gap-8">

          <Link
            to="/"
            className="transition hover:text-purple-400"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="transition hover:text-purple-400"
          >
            About
          </Link>

          <Link
            to="/projects"
            className="transition hover:text-purple-400"
          >
            Projects
          </Link>

          <Link
            to="/journal"
            className="transition hover:text-purple-400"
          >
            Journal
          </Link>

          <Link
            to="/contact"
            className="rounded-lg bg-purple-600 px-5 py-2.5 font-medium text-white transition hover:bg-purple-500"
          >
            Let's Talk
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
