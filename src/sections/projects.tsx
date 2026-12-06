
const projects = [
  {
    name: "Lisa Liso",
    category: "E-Commerce",
    status: "Completed",
    description:
      "A cleaner, faster skincare shopping experience with product browsing, cart functionality, checkout and an administration interface for managing orders and stock.",
    technologies: ["Astro", "Cloudflare"],
    featured: true,
  },
  {
    name: "Sentriq",
    category: "Fintech",
    status: "In Development",
    description:
      "A financial transaction monitoring platform designed to identify suspicious activity and provide fraud alerts through an Android application and backend API.",
    technologies: ["C#", "ASP.NET Core", "Kotlin", "Jetpack Compose"],
    featured: true,
  },
  {
    name: "StreetProof",
    category: "AI / Product Verification",
    status: "Concept / Planning",
    description:
      "An AI-assisted streetwear product verification concept exploring how product information and supporting evidence can help identify potentially counterfeit or misleading listings.",
    technologies: ["AI", "LLMs", "Product Verification"],
    featured: true,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-[#0B0D12] px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <div className="mb-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
            My Work
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Projects & <span className="text-purple-500">Experiments.</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-relaxed text-gray-400">
            A collection of applications, ideas and technical experiments
            that reflect my development journey and problem-solving approach.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project) => (
            <article
              key={project.name}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#171923] p-7 transition duration-300 hover:-translate-y-2 hover:border-purple-500/50"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="text-sm text-purple-400">
                  {project.category}
                </span>

                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
                  {project.status}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white transition group-hover:text-purple-400">
                {project.name}
              </h3>

              <p className="mt-5 flex-1 text-sm leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-white/5 px-3 py-2 text-xs text-gray-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;
