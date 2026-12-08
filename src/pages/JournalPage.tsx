const articles = [
  ['Backend Development', 'Technical Article', 'Understanding Dependency Injection in ASP.NET Core', 'Exploring how dependency injection works, why applications use it and how services are registered and consumed in ASP.NET Core.'],
  ['Software Development', 'Development Update', 'From Idea to Application: Building Sentriq', 'Documenting the development of a financial transaction monitoring platform, from backend architecture to Android integration.'],
  ['Learning Journey', 'Development Update', 'Learning Through Building', 'Reflecting on how practical projects help develop programming skills, strengthen problem-solving and connect theoretical concepts.'],
]

export default function JournalPage() {
  return (
    <div className="wrap py-12 min-h-[70vh]">
      <span className="bar" />
      <h1 className="text-4xl font-bold">Technical Journal</h1>
      <p className="mt-3 mb-8 max-w-2xl text-slate-300">A space where I document technical concepts, development experiences, challenges and lessons learned throughout my software engineering journey.</p>
      <div className="grid gap-5 md:grid-cols-3">
        {articles.map(([category, type, title, text]) => (
          <article key={title} className="flex flex-col rounded-lg border-b-4 border-violet-600 bg-[#171a23] p-6">
            <p className="text-sm text-violet-400">{category} • {type}</p>
            <h2 className="my-3 text-xl font-semibold">{title}</h2>
            <p className="flex-1 text-sm text-slate-400">{text}</p>
            <p className="mt-5 text-sm text-violet-400">Coming soon</p>
          </article>
        ))}
      </div>
    </div>
  )
}
