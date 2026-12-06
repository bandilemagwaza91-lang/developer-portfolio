
const interests = [
  {
    title: "Backend Development",
    description:
      "Building the logic, services and systems that power applications.",
  },
  {
    title: "Full-Stack Development",
    description:
      "Creating complete applications, from user interfaces to backend services.",
  },
  {
    title: "API Development",
    description:
      "Connecting applications and designing systems that communicate effectively.",
  },
  {
    title: "Artificial Intelligence",
    description:
      "Exploring how AI can support software development and solve practical problems.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0B0D12] px-6 py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            About Me<span className="text-purple-500">.</span>
          </h2>
        </div>

        {/* Main content */}
        <div className="grid gap-16 md:grid-cols-2">

          {/* Personal introduction */}
          <div>
            <h3 className="mb-6 text-2xl font-semibold text-white">
              My Journey into Technology
            </h3>

            <div className="space-y-5 leading-relaxed text-gray-400">
              <p>
                I'm a Bachelor of Information and Communications
                Technology student at Durban University of Technology,
                with a growing interest in software engineering and
                building practical technology solutions.
              </p>

              <p>
                My journey involves learning how software works
                beyond the user interface — understanding application
                architecture, backend systems, APIs and how different
                technologies work together.
              </p>

              <p>
                Through personal projects, I've been exploring
                different technologies, experimenting with ideas
                and developing applications that address practical
                problems.
              </p>

              <p>
                I believe in learning by building, understanding
                the reasoning behind technical decisions and
                continuously improving through experimentation.
              </p>
            </div>

            {/* Education */}
            <div className="mt-10 rounded-xl border border-white/10 bg-[#171923] p-6">
              <p className="mb-2 text-sm uppercase tracking-wider text-purple-400">
                Education
              </p>

              <h4 className="text-lg font-semibold text-white">
                Bachelor of Information and Communications Technology
              </h4>

              <p className="mt-2 text-sm text-gray-400">
                Durban University of Technology
              </p>
            </div>
          </div>

          {/* Technical interests */}
          <div>
            <h3 className="mb-6 text-2xl font-semibold text-white">
              Areas of Interest
            </h3>

            <p className="mb-8 leading-relaxed text-gray-400">
              I'm particularly interested in the following areas
              of technology and continue to develop my knowledge
              through coursework and practical projects.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {interests.map((interest) => (
                <article
                  key={interest.title}
                  className="rounded-xl border border-white/10 bg-[#171923] p-6 transition duration-300 hover:border-purple-500/50"
                >
                  <h4 className="mb-3 font-semibold text-white">
                    {interest.title}
                  </h4>

                  <p className="text-sm leading-relaxed text-gray-400">
                    {interest.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
