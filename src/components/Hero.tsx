const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0B0D12] px-6 pt-24"
    >
      {/* Background glow */}
      <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-purple-700/20 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">

        {/* Introduction */}
        <div>
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
            Software Developer
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
            Bandile Nhlanhla
            <span className="block text-purple-500">
              Magwaza.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-gray-400">
            Building software. Solving problems. Exploring technology.
            I develop applications, explore emerging technologies and
            turn ideas into practical solutions.
          </p>

          <p className="mt-5 text-sm text-gray-500">
            BICT Student · Durban University of Technology
          </p>

          {/* Actions */}
          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="rounded-lg bg-purple-600 px-7 py-3 font-medium text-white transition hover:bg-purple-500"
            >
              Explore My Work
            </a>

            <a
              href="https://github.com/bandilemagwaza91-lang"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/20 px-7 py-3 font-medium text-white transition hover:border-purple-500 hover:text-purple-400"
            >
              GitHub Profile ↗
            </a>

          </div>
        </div>

        {/* Visual */}
        <div className="relative hidden md:flex items-center justify-center">
          <div className="absolute h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" />

          <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#171923] p-8 shadow-2xl shadow-purple-950/30">

            <div className="mb-8 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>

            <p className="mb-4 text-sm text-gray-500">
              developer.ts
            </p>

            <div className="space-y-3 font-mono text-sm">
              <p className="text-purple-400">
                const developer = {"{"}
              </p>

              <p className="pl-6 text-gray-300">
                name: <span className="text-green-400">"Bandile Magwaza"</span>,
              </p>

              <p className="pl-6 text-gray-300">
                role: <span className="text-green-400">"Software Developer"</span>,
              </p>

              <p className="pl-6 text-gray-300">
                interests: [
              </p>

              <p className="pl-10 text-green-400">
                "Backend Development",
              </p>

              <p className="pl-10 text-green-400">
                "Full-Stack Development",
              </p>

              <p className="pl-10 text-green-400">
                "Artificial Intelligence"
              </p>

              <p className="pl-6 text-gray-300">],</p>

              <p className="text-purple-400">{"}"}</p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <p className="text-xs text-gray-500">
                // Always learning. Always building.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;