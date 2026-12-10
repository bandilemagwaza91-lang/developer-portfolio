import { Link, useSearchParams } from 'react-router-dom'

// type must be: completed, development or experiments
// path must match a route in App.tsx
const projects = [
  { title: 'Lisa Liso', type: 'completed', path: 'lisaliso', text: 'A rebuilt skincare e-commerce website with a cart, checkout and admin page.' },
  { title: 'Sentriq', type: 'development', path: 'sentriq', text: 'Transaction monitoring with an Android app and rule-based fraud detection.' },
  { title: 'StreetProof', type: 'experiments', path: 'streetproof', text: 'A concept for a more trustworthy streetwear marketplace.' },
  { title: 'Student File Manager', type: 'completed', path: 'studentfilemanager', text: 'A Python console app for managing student records saved to a file.' },
  { title: 'Library Management System', type: 'completed', path: 'librarysystem', text: 'A Python and Tkinter desktop app for managing library books.' },
]

const views = [
  { type: '', label: 'All', title: 'My Projects', color: '#7c3aed' },
  { type: 'completed', label: 'Completed', title: 'Completed Projects', color: '#22d38a' },
  { type: 'development', label: 'In Development', title: 'Projects in Development', color: '#3b82f6' },
  { type: 'experiments', label: 'Experiments', title: 'Experiments & Concepts', color: '#8b3cf6' },
]

export default function Projects() {
  const [params] = useSearchParams()
  const view = views.find((v) => v.type === params.get('type')) ?? views[0]
  const shown = projects.filter((p) => !view.type || p.type === view.type)

  return (
    <>
      <h1 className="text-3xl font-bold" style={{ color: view.color }}>{view.title}</h1>

      <div className="my-5 flex flex-wrap gap-3">
        {views.map((v) => (
          <Link
            key={v.label}
            to={v.type ? `/projects?type=${v.type}` : '/projects'}
            className="rounded-full border px-4 py-1 text-sm"
            style={{ borderColor: v === view ? v.color : '#ffffff22' }}
          >
            {v.label}
          </Link>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {shown.map((p) => (
          <Link
            key={p.path}
            to={`/projects/${p.path}`}
            className="block rounded-lg border-b-4 bg-[#171a23] p-6 transition hover:-translate-y-1"
            style={{ borderColor: views.find((v) => v.type === p.type)?.color }}
          >
            <h2 className="font-semibold">{p.title} →</h2>
            <p className="mt-2 text-sm text-slate-400">{p.text}</p>
          </Link>
        ))}
      </div>

      {shown.length === 0 && <p className="text-slate-400">Nothing here yet.</p>}
    </>
  )
}