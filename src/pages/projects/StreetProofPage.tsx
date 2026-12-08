import { Link } from 'react-router-dom'

type Section = { title: string; text?: string[]; cards?: string[][]; tags?: string[] }

const sections: Section[] = [
  {
    "title": "The Idea",
    "text": [
      "StreetProof is a concept for a platform that aims to address trust and authenticity concerns in the streetwear resale market.",
      "Sellers would submit products together with relevant details and supporting evidence. Submissions would be reviewed before products could be listed on the platform."
    ]
  },
  {
    "title": "The Problem",
    "text": [
      "Counterfeit products and misleading listings can make it difficult for buyers to determine whether a product is trustworthy. StreetProof explores how structured submissions and evidence-based review could help address this problem."
    ]
  },
  {
    "title": "Proposed Workflow (not yet implemented)",
    "cards": [
      [
        "01 Product Submission",
        "Sellers submit product details, images and supporting evidence."
      ],
      [
        "02 Evidence Analysis",
        "Structured checks and AI-assisted analysis help examine the submission."
      ],
      [
        "03 Human Review",
        "A reviewer evaluates the available information before making a decision."
      ],
      [
        "04 Listing Decision",
        "A review outcome determines whether a product can be listed."
      ]
    ]
  },
  {
    "title": "Using AI responsibly",
    "text": [
      "AI-assisted analysis is one of the areas being explored. The intention is to use AI as a supporting tool rather than allowing it to make final authenticity decisions on its own."
    ]
  },
  {
    "title": "Engineering Considerations",
    "cards": [
      [
        "AI-assisted analysis",
        "Explore how language models could help examine submitted information."
      ],
      [
        "Structured checks",
        "Use consistent validation criteria to support more reliable reviews."
      ],
      [
        "Human oversight",
        "Keep important verification decisions subject to human judgement."
      ]
    ]
  },
  {
    "title": "Current Progress",
    "text": [
      "StreetProof is currently in its concept and planning stage. The focus is on defining the problem, exploring the proposed verification workflow and considering the technical approach before implementation begins."
    ]
  },
  {
    "title": "What I Am Exploring",
    "text": [
      "This project challenges me to think about software reliability, evidence, automated analysis and the role of human decision-making. It is an opportunity to explore how technology can address a real-world problem while considering the limitations of AI."
    ]
  }
]

export default function StreetProofPage() {
  return (
    <div className="wrap py-10">
      <Link to="/projects" className="text-sm text-slate-400 hover:text-violet-400">← Back to Projects</Link>
      <section className="py-8">
        <span className="rounded-md border px-3 py-1 text-sm" style={{ color: '#a78bfa', borderColor: '#a78bfa' }}>Concept / Planning</span>
        <h1 className="my-4 text-5xl font-bold lg:text-6xl">Street<span className="text-violet-500">Proof</span></h1>
        <p className="max-w-2xl border-l-4 border-violet-600 pl-5 text-xl text-slate-300">Exploring a more trustworthy streetwear marketplace through product verification, supporting evidence and AI-assisted analysis.</p>
      </section>
      {sections.map((s) => (
        <section key={s.title} className="py-8">
          <span className="bar" />
          <h2 className="mb-4 text-2xl font-bold">{s.title}</h2>
          {s.text?.map((t) => <p key={t} className="mb-3 max-w-3xl leading-8 text-slate-300">{t}</p>)}
          <div className="grid gap-5 sm:grid-cols-2">
            {s.cards?.map(([title, text]) => (
              <div key={title} className="rounded-lg border-b-4 border-violet-600 bg-[#171a23] p-5">
                <h3 className="mb-2 font-semibold">{title}</h3>
                <p className="text-sm leading-6 text-slate-400">{text}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {s.tags?.map((t) => <span key={t} className="rounded-md bg-violet-500/10 px-4 py-2 text-sm text-violet-300">{t}</span>)}
          </div>
        </section>
      ))}
      <div className="flex flex-wrap gap-4">
        <Link to="/projects" className="btn !border-violet-600 bg-violet-700">Explore More Projects →</Link>
      </div>
    </div>
  )
}
