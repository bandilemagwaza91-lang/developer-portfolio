import { Link } from 'react-router-dom'

type Section = { title: string; text?: string[]; cards?: string[][]; tags?: string[] }

const sections: Section[] = [
  {
    "title": "The Project",
    "text": [
      "Sentriq is a full-stack financial transaction monitoring project. Its purpose is to identify potentially suspicious transaction patterns and make relevant results available through an Android application.",
      "The Android application communicates with a backend API responsible for processing transactions and applying predefined fraud detection rules."
    ]
  },
  {
    "title": "Recognising potentially suspicious activity",
    "text": [
      "Financial systems process many transactions. Identifying unusual patterns can help bring potentially suspicious activity to attention for further investigation."
    ]
  },
  {
    "title": "System Architecture",
    "cards": [
      [
        "Android Application",
        "Built with Kotlin and Jetpack Compose to submit transactions and display results."
      ],
      [
        "API Communication",
        "Retrofit handles HTTP communication between the Android application and backend."
      ],
      [
        "Backend API",
        "ASP.NET Core Web API receives and processes transaction requests."
      ],
      [
        "Fraud Detection Service",
        "Applies predefined rules to identify potentially suspicious transaction patterns."
      ]
    ]
  },
  {
    "title": "Rule-based transaction monitoring",
    "cards": [
      [
        "Large Transactions",
        "Flags transactions that exceed a predefined amount threshold."
      ],
      [
        "Rapid Transactions",
        "Identifies repeated transactions within a short time window."
      ],
      [
        "Location Monitoring",
        "Explores location information as part of transaction monitoring."
      ]
    ]
  },
  {
    "title": "Technology Stack",
    "tags": [
      "C#",
      "ASP.NET Core",
      "Kotlin",
      "Jetpack Compose",
      "Retrofit",
      "REST API"
    ]
  },
  {
    "title": "Current Progress",
    "text": [
      "The backend API and Android application have been created and successfully connected. Transaction submission and communication with the backend are working.",
      "Further development includes improving how alerts are presented in the Android application and expanding the system's functionality."
    ]
  },
  {
    "title": "What I Learned",
    "text": [
      "Sentriq has helped me understand how a mobile application, API and backend service work together. It has also given me practical experience with REST APIs, application architecture and implementing business rules in software."
    ]
  }
]

export default function SentriqPage() {
  return (
    <div className="wrap py-10">
      <Link to="/projects" className="text-sm text-slate-400 hover:text-violet-400">← Back to Projects</Link>
      <section className="py-8">
        <span className="rounded-md border px-3 py-1 text-sm" style={{ color: '#3b82f6', borderColor: '#3b82f6' }}>In Development</span>
        <h1 className="my-4 text-5xl font-bold lg:text-6xl">Sent<span className="text-violet-500">riq</span></h1>
        <p className="max-w-2xl border-l-4 border-violet-600 pl-5 text-xl text-slate-300">A financial transaction monitoring platform exploring rule-based fraud detection and real-time transaction alerts.</p>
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
        <a href="https://github.com/bandilemagwaza91-lang/Sentriq" target="_blank" rel="noreferrer" className="btn">View GitHub →</a>
        <Link to="/projects" className="btn !border-violet-600 bg-violet-700">Explore More Projects →</Link>
      </div>
    </div>
  )
}
