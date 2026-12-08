import { Link } from 'react-router-dom'
import About from './About'
import Journal from './Journal'
export default function AboutJournal() {
  return <section className="border-t border-white/10"><div className="mx-auto max-w-[1520px] px-5 lg:px-16 py-6 grid gap-10 lg:grid-cols-[1.2fr_2.2fr_1fr] items-center">
    <img src="/images/about.jpg" alt="Desk setup" className="w-full rounded-xl border border-white/10"/>
    <div><About/><Link to="/about" className="outline-btn">Learn More →</Link></div>
    <div className="lg:border-l border-violet-800 lg:pl-6"><Journal/><Link to="/journal" className="outline-btn">Read My Journal →</Link></div>
  </div></section>
}
