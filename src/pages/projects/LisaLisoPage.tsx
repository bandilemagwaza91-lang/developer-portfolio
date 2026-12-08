

import { Link } from 'react-router-dom'

const features = [
  ['Product Browsing', 'Customers can explore the available skincare products.'],
  ['Shopping Cart', 'Customers can add products to their cart before ordering.'],
  ['Checkout', 'Orders can be placed using Cash on Delivery or EFT.'],
  ['Admin Management', 'The business owner can manage orders and stock through an admin page.'],
]

const heading = 'mb-4 text-2xl font-bold'
const text = 'max-w-3xl leading-8 text-slate-300'

export default function LisaLisoPage() {
  return (
    <div className="wrap py-10">
      <Link to="/projects" className="text-sm text-slate-400 hover:text-violet-400">
        ← Back to Projects
      </Link>

      <section className="py-8">
        <span className="rounded-md border border-green-500/30 bg-green-500/10 px-3 py-1 text-sm text-green-400">
          Completed Project
        </span>
        <h1 className="mt-4 mb-4 text-5xl font-bold lg:text-6xl">
          Lisa <span className="text-violet-500">Liso</span>
        </h1>
        <p className="max-w-2xl border-l-4 border-violet-600 pl-5 text-xl text-slate-300">
          Rebuilding an existing skincare e-commerce experience with a focus on
          simplicity, usability and performance.
        </p>
      </section>

      <section className="border-t border-white/10 py-8">
        <span className="bar" />
        <h2 className={heading}>The Project</h2>
        <p className={text}>
          Lisa Liso is a skincare business for which I rebuilt the existing website
          to provide customers with a cleaner and faster shopping experience.
        </p>
        <p className={`${text} mt-4`}>
          The website allows customers to browse products, add items to their cart
          and complete orders using Cash on Delivery or EFT. The existing ordering
          workflow was retained.
        </p>
      </section>

      <section className="py-8">
        <span className="bar" />
        <h2 className={heading}>The Challenge</h2>
        <p className={text}>
          The goal was to improve how customers interact with the business online
          without disrupting the existing way orders are received and managed.
        </p>
      </section>

      <section className="py-8">
        <span className="bar" />
        <h2 className={heading}>The Solution</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {features.map(([title, description]) => (
            <div key={title} className="rounded-lg border-b-4 border-violet-600 bg-[#171a23] p-5">
              <h3 className="mb-2 font-semibold">{title}</h3>
              <p className="text-sm leading-6 text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-8">
        <span className="bar" />
        <h2 className={heading}>Technology</h2>
        <div className="flex gap-3">
          {['Astro', 'Cloudflare'].map((tech) => (
            <span key={tech} className="rounded-md border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
              {tech}
            </span>
          ))}
        </div>
      </section>

      <section className="py-8">
        <span className="bar" />
        <h2 className={heading}>What I Learned</h2>
        <p className={text}>
          This project gave me experience working on a real business website and
          thinking about the needs of both customers and the person managing the
          store. It also helped me understand how important usability and
          maintaining existing workflows are when improving an application.
        </p>
      </section>

      <Link to="/projects" className="btn !border-violet-600 bg-violet-700">
        Explore More Projects →
      </Link>
    </div>
  )
}