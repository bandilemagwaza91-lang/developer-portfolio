import { links } from '../data'
export default function Contact() {
  return <><h1 className="text-3xl font-bold">Contact Me</h1><a className="outline-btn" href={links.email}>Send an email</a></>
}
