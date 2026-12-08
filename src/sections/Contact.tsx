import { links } from '../data'

export default function Contact() {
  return (
    <div className="mx-auto max-w-3xl py-10 text-center">
      <h1 className="text-4xl font-bold md:text-6xl">Let's Build Something <span className="block text-violet-500">Meaningful.</span></h1>
      <p className="my-8 text-lg text-slate-300">I'm always interested in connecting with people, exploring opportunities and discussing technology. Whether you're a recruiter, developer or fellow enthusiast, I'd be happy to hear from you.</p>
      <a href={links.email} className="btn !border-violet-600 bg-violet-700">Get in Touch ↗</a>
      <div className="mt-12 flex justify-center gap-8 text-slate-400">
        <a href={links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </div>
    </div>
  )
}
