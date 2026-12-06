
function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0B0D12] px-6 py-32"
    >
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-700/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl text-center">

        {/* Heading */}
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
          Get in Touch
        </p>

        <h2 className="text-4xl font-bold text-white md:text-6xl">
          Let's Build Something
          <span className="block text-purple-500">
            Meaningful.
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-400">
          I'm always interested in connecting with people,
          exploring opportunities and discussing technology.
          Whether you're a recruiter, developer or fellow
          enthusiast, I'd be happy to hear from you.
        </p>

        {/* Email */}
        <div className="mt-12">
          <a
            href="mailto:YOUR_EMAIL@gmail.com"
            className="inline-flex items-center gap-3 rounded-lg bg-purple-600 px-8 py-4 font-medium text-white transition hover:bg-purple-500"
          >
            Get in Touch
            <span>↗</span>
          </a>
        </div>

        {/* Social links */}
        <div className="mt-16 flex flex-wrap justify-center gap-8">

          <a
            href="https://github.com/bandilemagwaza91-lang"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 transition hover:text-purple-400"
          >
            GitHub ↗
          </a>

          <a
            href="YOUR_LINKEDIN_URL"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 transition hover:text-purple-400"
          >
            LinkedIn ↗
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;
