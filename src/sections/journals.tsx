
const articles = [
  {
    category: "Backend Development",
    title: "Understanding Dependency Injection in ASP.NET Core",
    description:
      "Exploring how dependency injection works, why applications use it and how services are registered and consumed in ASP.NET Core.",
    date: "Technical Article",
    slug: "dependency-injection",
  },
  {
    category: "Software Development",
    title: "From Idea to Application: Building Sentriq",
    description:
      "Documenting the development of a financial transaction monitoring platform, from backend architecture to Android integration.",
    date: "Development Update",
    slug: "building-sentriq",
  },
  {
    category: "Learning Journey",
    title: "Learning Through Building",
    description:
      "Reflecting on how practical projects help develop programming skills, strengthen problem-solving and connect theoretical concepts.",
    date: "Development Update",
    slug: "learning-through-building",
  },
];

function Journal() {
  return (
    <section
      id="journal"
      className="bg-[#0B0D12] px-6 py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
            Thoughts & Progress
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Technical Journal<span className="text-purple-500">.</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-relaxed text-gray-400">
            A space where I document technical concepts,
            development experiences, challenges and lessons
            learned throughout my software engineering journey.
          </p>
        </div>

        {/* Articles */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {articles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#171923] p-8 transition duration-300 hover:-translate-y-2 hover:border-purple-500/50"
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                <span className="text-sm text-purple-400">
                  {article.category}
                </span>

                <span className="text-xs text-gray-500">
                  {article.date}
                </span>
              </div>

              <h3 className="mb-4 text-xl font-semibold text-white transition group-hover:text-purple-400">
                {article.title}
              </h3>

              <p className="flex-1 text-sm leading-relaxed text-gray-400">
                {article.description}
              </p>

              <div className="mt-8 border-t border-white/10 pt-5">
                <span className="text-sm font-medium text-purple-400">
                  Coming soon →
                </span>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Journal;
