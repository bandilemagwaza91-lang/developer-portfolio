const Navbar = () => {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0B0D12]/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <a href="#" className="text-xl font-bold tracking-tight text-white">
          Bandile<span className="text-purple-500">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#home" className="text-sm text-gray-400 transition hover:text-white">
            Home
          </a>

          <a href="#about" className="text-sm text-gray-400 transition hover:text-white">
            About
          </a>

          <a href="#projects" className="text-sm text-gray-400 transition hover:text-white">
            Projects
          </a>

          <a href="#journal" className="text-sm text-gray-400 transition hover:text-white">
            Journal
          </a>
        </div>

        <a
          href="#contact"
          className="rounded-lg border border-purple-500/50 px-5 py-2 text-sm font-medium text-purple-400 transition hover:bg-purple-500 hover:text-white"
        >
          Let's Talk
        </a>

      </div>
    </nav>
  );
};

export default Navbar;