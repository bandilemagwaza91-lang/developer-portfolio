  
import { Link } from 'react-router-dom';

const LisaLisoPage = () => {
  return (
    <main className="min-h-screen bg-[#0B0D12] px-6 pb-24 pt-32 text-white">
      <div className="mx-auto max-w-5xl">
        <Link to="/projects" className="mb-12 inline-block text-sm text-gray-400 hover:text-purple-400">
          ← Back to Projects
        </Link>

        <section className="mb-20">
          <span className="mb-6 inline-block rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-xs text-green-400">
            Completed Project
          </span>

          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
            Project Case Study
          </p>

          <h1 className="mb-6 text-5xl font-bold sm:text-7xl">
            Lisa <span className="text-purple-500">Liso</span>
          </h1>

          <p className="max-w-3xl text-xl leading-relaxed text-gray-400">
            Rebuilding an existing skincare e-commerce experience with a
            focus on simplicity, usability and performance.
          </p>
        </section>

        <section className="mb-20 grid gap-10 border-y border-white/10 py-10 md:grid-cols-[1fr_2fr]">
          <p className="text-sm uppercase tracking-widest text-gray-500">
            Overview
          </p>

          <div>
            <h2 className="mb-5 text-2xl font-semibold">The Project</h2>
            <p className="leading-8 text-gray-400">
              Lisa Liso is a skincare business for which I rebuilt the
              existing website to provide customers with a cleaner and
              faster shopping experience.
            </p>
            <p className="mt-4 leading-8 text-gray-400">
              The website allows customers to browse products, add items
              to their cart and complete orders using Cash on Delivery
              or EFT. The existing ordering workflow was retained.
            </p>
          </div>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            01 / The Challenge
          </p>
          <h2 className="mb-6 text-3xl font-bold">
            Creating a better shopping experience.
          </h2>
          <p className="max-w-3xl leading-8 text-gray-400">
            The goal was to improve how customers interact with the
            business online without disrupting the existing way orders
            are received and managed.
          </p>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            02 / The Solution
          </p>
          <h2 className="mb-8 text-3xl font-bold">
            A cleaner and more practical website.
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ['Product Browsing', 'Customers can explore the available skincare products.'],
              ['Shopping Cart', 'Customers can add products to their cart before ordering.'],
              ['Checkout', 'Orders can be placed using Cash on Delivery or EFT.'],
              ['Admin Management', 'The business owner can manage orders and stock through an admin page.'],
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
            03 / Technology
          </p>
          <h2 className="mb-6 text-3xl font-bold">Built with modern web tools.</h2>

          <div className="flex flex-wrap gap-3">
            {['Astro', 'Cloudflare'].map((tech) => (
              <span key={tech} className="rounded-lg border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-widest text-purple-400">
            04 / What I Learned
          </p>
          <h2 className="mb-6 text-3xl font-bold">
            Building for a real-world business.
          </h2>
          <p className="max-w-3xl leading-8 text-gray-400">
            This project gave me experience working on a real business
            website and thinking about the needs of both customers and
            the person managing the store. It also helped me understand
            how important usability and maintaining existing workflows
            are when improving an application.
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

export default LisaLisoPage;
