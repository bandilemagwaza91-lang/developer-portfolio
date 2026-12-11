import Icon from './icons'
import { links } from '../data'
export default function Footer() {
  return <footer className="border-t border-white/10"><div className="mx-auto max-w-[1520px] px-5 lg:px-16 py-3 flex flex-wrap items-center justify-between gap-4 text-sm">
    <div className="flex items-center gap-4"><b className="text-3xl tracking-tighter text-violet-600">BM</b><b>Bandile Nhlanhla Magwaza</b><span className="hidden text-slate-400 sm:inline">| Software Developer</span></div>
    <div className="flex gap-7">{([['github','GitHub'],['linkedin','LinkedIn'],['email','Email']] as const).map(([k,t])=><a key={k} href={links[k]} className="flex gap-2"><Icon n={k==='email'?'mail':k}/>{t}</a>)}</div>
   <small className="text-slate-400">© {new Date().getFullYear()} Bandile Nhlanhla Magwaza. All rights reserved.</small></div></footer>
}
