import { Link } from 'react-router-dom'

type Section = { title: string; text?: string[]; cards?: string[][]; tags?: string[] }

const sections: Section[] = [
  {
    "title": "The Project",
    "text": [
      "Users can add, view, search and delete student records, with file handling keeping the data after the program closes."
    ]
  },
  {
    "title": "The Goal",
    "text": [
      "To strengthen my foundational programming and system design skills by simulating how real applications manage data beyond runtime memory."
    ]
  },
  {
    "title": "Features",
    "cards": [
      [
        "Add and View",
        "Add students by name and age and view everyone registered."
      ],
      [
        "Search",
        "Find a student by name."
      ],
      [
        "Delete",
        "Remove a student record."
      ],
      [
        "Saving and Loading",
        "Data is saved to a file and loaded when the program starts."
      ]
    ]
  },
  {
    "title": "Technology",
    "tags": [
      "Python",
      "File Handling"
    ]
  },
  {
    "title": "What I Learned",
    "text": [
      "Functions and modular design, loops and conditionals, file reading and writing, input validation and program flow."
    ]
  }
]

export default function StudentFileManagerPage() {
  return (
    <div className="wrap py-10">
      <Link to="/projects" className="text-sm text-slate-400 hover:text-violet-400">← Back to Projects</Link>
      <section className="py-8">
        <span className="rounded-md border px-3 py-1 text-sm" style={{ color: '#22d38a', borderColor: '#22d38a' }}>Completed Project</span>
        <h1 className="my-4 text-5xl font-bold lg:text-6xl">Student <span className="text-violet-500">File Manager</span></h1>
        <p className="max-w-2xl border-l-4 border-violet-600 pl-5 text-xl text-slate-300">A console-based student management system built in Python, at the beginning of my journey.</p>
      </section>
      {sections.map((s) => (
        <section key={s.title} className="py-8">
          <span className="bar" />
          <h2 className="mb-4 text-2xl font-bold">{s.title}</h2>
          {s.text?.map((t) => <p key={t} className="mb-3 max-w-3xl leading-8 text-slate-300">{t}</p>)}
          <div className="grid gap-5 sm:grid-cols-2">
            {s.cards?.map(([title, text]) => (
              <div key={title} className="rounded-lg border-b-4 border-violet-600 bg-[#171a23] p-5">
                <h3 className="mb-2 font-semibold">{title}</h3>
                <p className="text-sm leading-6 text-slate-400">{text}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {s.tags?.map((t) => <span key={t} className="rounded-md bg-violet-500/10 px-4 py-2 text-sm text-violet-300">{t}</span>)}
          </div>
        </section>
      ))}
      <div className="flex flex-wrap gap-4">
        <a href="https://github.com/bandilemagwaza91-lang" target="_blank" rel="noreferrer" className="btn">View GitHub →</a>
        <Link to="/projects" className="btn !border-violet-600 bg-violet-700">Explore More Projects →</Link>
      </div>
    </div>
  )
}
