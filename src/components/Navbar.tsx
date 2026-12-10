import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Icon from './icons'
import { links } from '../data'
export default function Navbar() {
  const [light, setLight] = useState(() => document.documentElement.classList.contains('light'))
  const toggleTheme = () => {
    const next = !light
    document.documentElement.classList.toggle('light', next)
    try { localStorage.setItem('theme', next ? 'light' : 'dark') } catch { /* ignore */ }
    setLight(next)
  }
  const round = 'grid place-items-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5'
  return <header className="border-b border-white/10"><div className="mx-auto max-w-[1520px] px-5 lg:px-16 min-h-14 flex flex-wrap items-stretch justify-between gap-3">
    <Link to="/" className="flex items-center gap-2 py-2 font-semibold sm:gap-3 sm:text-lg"><b className="text-3xl tracking-tighter text-violet-600 sm:text-4xl">BM</b><span className="sm:hidden">Bandile Magwaza</span><span className="hidden sm:inline">Bandile Nhlanhla Magwaza</span></Link>
    <nav className="flex gap-1 text-sm md:gap-4 md:text-[15px] lg:gap-10 max-md:order-3 max-md:w-full max-md:justify-between max-md:border-t max-md:border-white/10">
      {['Home','About','Projects','Journal','Contact'].map(t => <NavLink key={t} end={t==='Home'} to={t==='Home'?'/':'/'+t.toLowerCase()}
        className={({isActive}) => `flex items-center px-2 py-3 md:px-3 md:py-0 border-b-[3px] ${isActive?'border-violet-600 font-semibold':'border-transparent'}`}>{t}{t==='Projects'&&<span className="hidden md:inline">&nbsp;⌄</span>}</NavLink>)}
    </nav>
    <div className="flex gap-2 sm:gap-4 items-center">
      <a className={round} href={links.github} aria-label="GitHub"><Icon n="github"/></a>
      <a className={round} href={links.linkedin} aria-label="LinkedIn"><Icon n="linkedin"/></a>
      <button className={round} onClick={toggleTheme} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}><Icon n={light ? 'moon' : 'sun'}/></button>
    </div></div></header>
}
