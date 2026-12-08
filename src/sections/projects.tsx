import { Link, useSearchParams } from 'react-router-dom'

// Change each "type" to match the real status: completed, development or experiments
const projects = [
  { name: 'LisaLiso', type: 'completed' },
  { name: 'Sentriq', type: 'development' },
  { name: 'StreetProof', type: 'experiments' },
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
            key={p.name}
            to={`/projects/${p.name.toLowerCase()}`}
            className="rounded-lg border-b-4 bg-[#171a23] p-6"
            style={{ borderColor: views.find((v) => v.type === p.type)?.color }}
          >
            {p.name} →
          </Link>
        ))}
      </div>

      {shown.length === 0 && <p className="text-slate-400">Nothing here yet.</p>}
    </>
  )
}