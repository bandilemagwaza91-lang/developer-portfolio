  
import { Link } from 'react-router-dom';

const SentriqPage = () => {
  return (
    <main className="min-h-screen bg-[#0B0D12] px-6 pb-24 pt-32 text-white">
      <div className="mx-auto max-w-5xl">
        <Link to="/projects" className="mb-12 inline-block text-sm text-gray-400 hover:text-purple-400">
          ← Back to Projects
        </Link>

        <section className="mb-20">
          <span className="mb-6 inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-xs text-yellow-400">
            In Development
          </span>

          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
            Project Case Study
          </p>

          <h1 className="mb-6 text-5xl font-bold sm:text-7xl">
            Sent<span className="text-purple-500">riq</span>
          </h1>

          <p className="max-w-3xl text-xl leading-relaxed text-gray-400">
            A financial transaction monitoring platform exploring
            rule-based fraud detection and real-time transaction alerts.
          </p>
        </section>

        <section className="mb-20 grid gap-10 border-y border-white/10 py-10 md:grid-cols-[1fr_2fr]">
          <p className="text-sm uppercase tracking-widest text-gray-500">
            Overview
          </p>

          <div>
            <h2 className="mb-5 text-2xl font-semibold">The Project</h2>
            <p className="leading-8 text-gray-400">
              Sentriq is a full-stack financial transaction monitoring
              project. Its purpose is to identify potentially suspicious
              transaction patterns and make relevant results available
              through an Android application.
            </p>
            <p className="mt-4 leading-8 text-gray-400">
              The Android application communicates with a backend API
              responsible for processing transactions and applying
              predefined fraud detection rules.
            </p>
          </div>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            01 / The Problem
          </p>
          <h2 className="mb-6 text-3xl font-bold">
            Recognising potentially suspicious activity.
          </h2>
          <p className="max-w-3xl leading-8 text-gray-400">
            Financial systems process many transactions. Identifying
            unusual patterns can help bring potentially suspicious
            activity to attention for further investigation.
          </p>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            02 / System Architecture
          </p>
          <h2 className="mb-8 text-3xl font-bold">
            Connecting Android and backend services.
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ['Android Application', 'Built with Kotlin and Jetpack Compose to submit transactions and display results.'],
              ['API Communication', 'Retrofit handles HTTP communication between the Android application and backend.'],
              ['Backend API', 'ASP.NET Core Web API receives and processes transaction requests.'],
              ['Fraud Detection Service', 'Applies predefined rules to identify potentially suspicious transaction patterns.'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                <h3 className="mb-3 text-xl font-semibold">{title}</h3>
                <p className="leading-7 text-gray-400">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            03 / Detection Logic
          </p>
          <h2 className="mb-8 text-3xl font-bold">
            Rule-based transaction monitoring.
          </h2>

          <div className="space-y-4">
            {[
              ['Large Transactions', 'Flags transactions that exceed a predefined amount threshold.'],
              ['Rapid Transactions', 'Identifies repeated transactions within a short time window.'],
              ['Location Monitoring', 'Explores location information as part of transaction monitoring.'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-xl border border-white/10 p-6">
                <h3 className="mb-2 font-semibold">{title}</h3>
                <p className="text-sm leading-7 text-gray-400">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            04 / Technology
          </p>
          <h2 className="mb-6 text-3xl font-bold">Technology Stack</h2>

          <div className="flex flex-wrap gap-3">
            {[
              'C#',
              'ASP.NET Core',
              'Kotlin',
              'Jetpack Compose',
              'Retrofit',
              'REST API',
            ].map((tech) => (
              <span key={tech} className="rounded-lg border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            05 / Current Progress
          </p>
          <h2 className="mb-6 text-3xl font-bold">
            Building and connecting the system.
          </h2>
          <p className="max-w-3xl leading-8 text-gray-400">
            The backend API and Android application have been created
            and successfully connected. Transaction submission and
            communication with the backend are working.
          </p>
          <p className="mt-4 max-w-3xl leading-8 text-gray-400">
            Further development includes improving how alerts are
            presented in the Android application and expanding the
            system's functionality.
          </p>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            06 / What I Learned
          </p>
          <h2 className="mb-6 text-3xl font-bold">
            Understanding full-stack communication.
          </h2>
          <p className="max-w-3xl leading-8 text-gray-400">
            Sentriq has helped me understand how a mobile application,
            API and backend service work together. It has also given
            me practical experience with REST APIs, application
            architecture and implementing business rules in software.
          </p>
        </section>

        <a
          href="https://github.com/bandilemagwaza91-lang/Sentriq"
          target="_blank"
          rel="noreferrer"
          className="mr-4 inline-block rounded-lg border border-white/20 px-6 py-3 font-medium transition hover:border-purple-500"
        >
          View GitHub →
        </a>

        <Link
          to="/projects"
          className="inline-block rounded-lg bg-purple-600 px-6 py-3 font-medium transition hover:bg-purple-500"
        >
          More Projects
        </Link>
      </div>
    </main>
  );
};

export default SentriqPage;
