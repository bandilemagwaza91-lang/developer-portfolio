import { Link } from 'react-router-dom'
import Icon from './icons'
import { links } from '../data'
export default function Hero() {
  return <section className="relative overflow-hidden">
    <img src="/images/hero.jpg" alt="Laptop with code beside a neon sign" className="block w-full h-44 sm:h-72 lg:absolute lg:right-0 lg:top-0 lg:h-full lg:w-[60%] object-cover [mask-image:linear-gradient(to_bottom,black_65%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,black_20%)]"/>
    <div className="wrap relative py-6 lg:py-8 lg:min-h-[382px]">
      <span className="rounded-md bg-violet-900/60 px-3 py-1 text-sm font-medium">Software Developer</span>
      <h1 className="mt-4 text-[clamp(1.875rem,9vw,2.5rem)] sm:text-5xl lg:text-6xl font-bold leading-none break-words">Bandile Nhlanhla<br/><span className="text-violet-500">Magwaza</span></h1>
      <p className="mt-5 max-w-xl border-l-4 border-violet-600 pl-4 text-base sm:text-xl text-slate-300">Building practical software solutions, exploring emerging technologies and turning ideas into reality.</p>
      <div className="mt-5 flex flex-wrap gap-3 sm:gap-4">
        <a className="btn !border-violet-600 bg-violet-700 max-sm:w-full max-sm:justify-center" href={links.github}><Icon n="github"/>View GitHub →</a>
        <a className="btn max-sm:w-full max-sm:justify-center" href="/cv.pdf" download><Icon n="download"/>Download CV</a>
        <Link className="btn max-sm:w-full max-sm:justify-center" to="/contact"><Icon n="mail"/>Contact Me</Link>
      </div>
      <p className="mt-6 flex gap-3 text-sm text-slate-300"><Icon n="cap"/>BICT • Durban University of Technology (DUT)</p>
    </div></section>
}
