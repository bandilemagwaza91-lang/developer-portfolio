import { Link } from 'react-router-dom'
export default function Projects() {
  return <><h1 className="text-3xl font-bold mb-5">My Projects</h1><div className="grid gap-5 md:grid-cols-3">{['LisaLiso','Sentriq','StreetProof'].map(n=><Link key={n} to={'/projects/'+n.toLowerCase()} className="rounded-lg bg-[#171a23] p-6 border-b-4 border-violet-600">{n} →</Link>)}</div></>
}
