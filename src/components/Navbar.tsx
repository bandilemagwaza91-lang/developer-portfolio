import { Link, NavLink } from 'react-router-dom'
import Icon from './icons'
import { links } from '../data'
export default function Navbar() {
  const round = 'grid place-items-center w-9 h-9 rounded-full bg-white/5'
  return <header className="border-b border-white/10"><div className="mx-auto max-w-[1520px] px-5 lg:px-16 min-h-14 flex flex-wrap items-stretch justify-between gap-3">
    <Link to="/" className="flex items-center gap-3 font-semibold text-lg"><b className="text-4xl tracking-tighter text-violet-600">BM</b>Bandile Nhlanhla Magwaza</Link>
    <nav className="flex gap-2 lg:gap-10 text-[15px] max-md:order-3 max-md:w-full max-md:h-10">
      {['Home','About','Projects','Journal','Contact'].map(t => <NavLink key={t} end={t==='Home'} to={t==='Home'?'/':'/'+t.toLowerCase()}
        className={({isActive}) => `flex items-center px-3 border-b-[3px] ${isActive?'border-violet-600 font-semibold':'border-transparent'}`}>{t}{t==='Projects'&&' ⌄'}</NavLink>)}
    </nav>
    <div className="flex gap-4 items-center">
      <a className={round} href={links.github} aria-label="GitHub"><Icon n="github"/></a>
      <a className={round} href={links.linkedin} aria-label="LinkedIn"><Icon n="linkedin"/></a>
      <button className={round} onClick={()=>document.body.classList.toggle('light')} aria-label="Toggle theme"><Icon n="moon"/></button>
    </div></div></header>
}
