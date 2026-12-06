
const skillGroups = [
  {
    title: "Programming Languages",
    description: "Languages I've used in coursework and projects.",
    skills: ["C#", "Kotlin", "Python", "Java", "JavaScript", "TypeScript"],
  },
  {
    title: "Frameworks & Development",
    description: "Tools and frameworks I've explored while building applications.",
    skills: [
      "ASP.NET Core",
      "React",
      "Astro",
      "Jetpack Compose",
      "Tailwind CSS",
      "Tkinter",
    ],
  },
  {
    title: "Databases & Data",
    description: "Technologies and concepts related to data management.",
    skills: ["SQL", "Room", "Data Structures", "Data Modelling"],
  },
  {
    title: "Tools & Platforms",
    description: "Tools used in my development workflow.",
    skills: [
      "Git",
      "GitHub",
      "Visual Studio",
      "VS Code",
      "Android Studio",
      "Cloudflare",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#0B0D12] px-6 py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
            My Toolkit
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Technical Skills<span className="text-purple-500">.</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-relaxed text-gray-400">
            Technologies, programming languages and development
            tools I've explored through academic learning and
            practical software projects.
          </p>
        </div>

        {/* Skill categories */}
        <div className="grid gap-6 md:grid-cols-2">

          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-2xl border border-white/10 bg-[#171923] p-8 transition duration-300 hover:border-purple-500/40"
            >
              <h3 className="mb-3 text-xl font-semibold text-white">
                {group.title}
              </h3>

              <p className="mb-6 text-sm text-gray-400">
                {group.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition hover:border-purple-500/50 hover:text-purple-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;
