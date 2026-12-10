const certifications = [
  {
    title: 'Ethical Hacker',
    date: 'September 2026',
    file: '/certificates/ethical-hacker.pdf',
    text: 'Foundations in security awareness and how systems get attacked, which helps me write safer software.',
  },
  {
    title: 'Linux Unhatched',
    date: 'August 2026',
    file: '/certificates/linux-unhatched.pdf',
    text: 'Working with Linux and the command line, which supports backend and server-side development.',
  },
]

const skills = [
  ['Programming', 'Python, Kotlin, C#, object-oriented programming'],
  ['Mobile and Web', 'Jetpack Compose, Retrofit, ASP.NET Core, React, TypeScript, Tailwind CSS'],
  ['Databases', 'Relational design, ER modelling, SQL, normalisation'],
  ['Systems and Security', 'Computer architecture, cryptography fundamentals, access control'],
  ['Tools', 'Git and GitHub'],
  ['Fundamentals', 'Data structures, Big-O analysis, searching and sorting'],
]

export default function Skills() {
  return (
    <>
      <h2 className="mt-8 mb-4 text-2xl font-bold">Technical Skills</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map(([title, items]) => (
          <div key={title} className="rounded-lg bg-[#171a23] p-4">
            <h3 className="font-semibold text-violet-400">{title}</h3>
            <p className="mt-1 text-sm text-slate-300">{items}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 mb-4 text-2xl font-bold">Certifications</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {certifications.map((c) => (
          <div key={c.title} className="flex flex-col rounded-lg border-b-4 border-violet-600 bg-[#171a23] p-5">
            <h3 className="text-lg font-semibold">{c.title}</h3>
            <p className="text-sm text-violet-400">Durban University of Technology • Cisco Networking Academy</p>
            <p className="mt-1 text-xs text-slate-500">Completed {c.date}</p>
            <p className="my-3 flex-1 text-sm leading-6 text-slate-400">{c.text}</p>
            <a href={c.file} target="_blank" rel="noreferrer" className="text-sm font-medium text-violet-400">View certificate →</a>
          </div>
        ))}
      </div>
    </>
  )
}
