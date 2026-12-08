import { Link } from 'react-router-dom'
import Icon from '../components/icons'
export default function ProjectCategories() {
  return <section className="wrap py-7 grid gap-7 md:grid-cols-3 lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
    <div className="md:col-span-3 lg:col-span-1"><span className="bar"/><h2 className="text-3xl font-bold">My Projects</h2><p className="text-slate-300">A showcase of my work, from completed solutions to ongoing developments.</p><Link to="/projects" className="outline-btn">View All Projects →</Link></div>
    {([['check','#22d38a','Completed Projects','Delivered applications with real-world value.'],['code','#3b82f6','Projects in Development','Actively building and improving solutions.'],['flask','#8b3cf6','Experiments & Concepts','Exploring ideas, prototypes and new technologies.']] as const).map(([i,c,t,p])=>
    <Link to={`/projects?type=${{check:'completed',code:'development',flask:'experiments'}[i]}`} key={t} className="flex gap-4 rounded-lg bg-[#171a23] p-5 border-b-4" style={{borderColor:c}}>
      <span style={{color:c}}><Icon n={i} size={40}/></span><div className="flex-1"><h3 className="font-semibold">{t}</h3><p className="mt-2 text-sm text-slate-400">{p}</p></div><span className="self-end mb-2 grid place-items-center w-8 h-8 shrink-0 rounded-full bg-white/10">→</span></Link>)}
  </section>
}
