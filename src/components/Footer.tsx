
function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0D12] px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

        {/* Identity */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-bold text-white">
            Bandile Nhlanhla Magwaza
            <span className="text-purple-500">.</span>
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Building software. Solving problems. Exploring technology.
          </p>
        </div>

        {/* Social links */}
        <div className="flex gap-6 text-sm text-gray-400">
          <a
            href="https://github.com/bandilemagwaza91-lang"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-purple-400"
          >
            GitHub ↗
          </a>

          <a
            href="YOUR_LINKEDIN_URL"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-purple-400"
          >
            LinkedIn ↗
          </a>

          <a
            href="mailto:YOUR_EMAIL@gmail.com"
            className="transition hover:text-purple-400"
          >
            Email ↗
          </a>
        </div>

      </div>

      {/* Copyright */}
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center">
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} Bandile Nhlanhla Magwaza.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
