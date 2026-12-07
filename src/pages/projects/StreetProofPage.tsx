 
import { Link } from 'react-router-dom';

const StreetProofPage = () => {
  return (
    <main className="min-h-screen bg-[#0B0D12] px-6 pb-24 pt-32 text-white">
      <div className="mx-auto max-w-5xl">
        <Link to="/projects" className="mb-12 inline-block text-sm text-gray-400 hover:text-purple-400">
          ← Back to Projects
        </Link>

        <section className="mb-20">
          <span className="mb-6 inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs text-purple-300">
            Concept / Planning
          </span>

          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
            Project Case Study
          </p>

          <h1 className="mb-6 text-5xl font-bold sm:text-7xl">
            Street<span className="text-purple-500">Proof</span>
          </h1>

          <p className="max-w-3xl text-xl leading-relaxed text-gray-400">
            Exploring a more trustworthy streetwear marketplace through
            product verification, supporting evidence and AI-assisted analysis.
          </p>
        </section>

        <section className="mb-20 grid gap-10 border-y border-white/10 py-10 md:grid-cols-[1fr_2fr]">
          <p className="text-sm uppercase tracking-widest text-gray-500">
            Overview
          </p>

          <div>
            <h2 className="mb-5 text-2xl font-semibold">The Idea</h2>
            <p className="leading-8 text-gray-400">
              StreetProof is a concept for a platform that aims to address
              trust and authenticity concerns in the streetwear resale market.
            </p>
            <p className="mt-4 leading-8 text-gray-400">
              Sellers would submit products together with relevant details
              and supporting evidence. Submissions would be reviewed before
              products could be listed on the platform.
            </p>
          </div>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            01 / The Problem
          </p>
          <h2 className="mb-6 text-3xl font-bold">
            Making online streetwear purchases more trustworthy.
          </h2>
          <p className="max-w-3xl leading-8 text-gray-400">
            Counterfeit products and misleading listings can make it
            difficult for buyers to determine whether a product is
            trustworthy. StreetProof explores how structured submissions
            and evidence-based review could help address this problem.
          </p>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            02 / Proposed Workflow
          </p>
          <h2 className="mb-8 text-3xl font-bold">
            From product submission to review.
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ['Product Submission', 'Sellers submit product details, images and supporting evidence.'],
              ['Evidence Analysis', 'Structured checks and AI-assisted analysis help examine the submission.'],
              ['Human Review', 'A reviewer evaluates the available information before making a decision.'],
              ['Listing Decision', 'A review outcome determines whether a product can be listed.'],
            ].map(([title, description], index) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                <span className="mb-5 block text-sm text-purple-400">
                  0{index + 1}
                </span>
                <h3 className="mb-3 text-xl font-semibold">{title}</h3>
                <p className="leading-7 text-gray-400">{description}</p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm text-gray-500">
            This is a proposed workflow, not a description of implemented features.
          </p>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            03 / Engineering Considerations
          </p>
          <h2 className="mb-6 text-3xl font-bold">
            Using AI responsibly.
          </h2>
          <p className="mb-8 max-w-3xl leading-8 text-gray-400">
            AI-assisted analysis is one of the areas being explored.
            The intention is to use AI as a supporting tool rather than
            allowing it to make final authenticity decisions on its own.
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              ['AI-assisted analysis', 'Explore how language models could help examine submitted information.'],
              ['Structured checks', 'Use consistent validation criteria to support more reliable reviews.'],
              ['Human oversight', 'Keep important verification decisions subject to human judgement.'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-xl border border-white/10 p-6">
                <h3 className="mb-3 font-semibold">{title}</h3>
                <p className="text-sm leading-7 text-gray-400">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20 rounded-2xl border border-purple-500/20 bg-purple-500/[0.05] p-8 sm:p-10">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            04 / Current Progress
          </p>
          <h2 className="mb-6 text-3xl font-bold">
            From concept to implementation.
          </h2>
          <p className="max-w-3xl leading-8 text-gray-400">
            StreetProof is currently in its concept and planning stage.
            The focus is on defining the problem, exploring the proposed
            verification workflow and considering the technical approach
            before implementation begins.
          </p>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            05 / What I Am Exploring
          </p>
          <h2 className="mb-6 text-3xl font-bold">
            Engineering beyond the code.
          </h2>
          <p className="max-w-3xl leading-8 text-gray-400">
            This project challenges me to think about software reliability,
            evidence, automated analysis and the role of human decision-making.
            It is an opportunity to explore how technology can address a
            real-world problem while considering the limitations of AI.
          </p>
        </section>

        <Link
          to="/projects"
          className="inline-block rounded-lg bg-purple-600 px-6 py-3 font-medium transition hover:bg-purple-500"
        >
          Explore More Projects →
        </Link>
      </div>
    </main>
  );
};

export default StreetProofPage;
