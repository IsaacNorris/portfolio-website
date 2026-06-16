import { useEffect } from "react";
import { scrollToSection } from "../utils/scroll";

const projects = [
  {
    title: "Project One",
    description:
      "A brief description of your first project. Highlight the problem it solves and the tech you used.",
    tags: ["React", "Node.js"],
  },
  {
    title: "Project Two",
    description:
      "A brief description of your second project. Replace this placeholder with your own work.",
    tags: ["TypeScript", "Tailwind"],
  },
  {
    title: "Project Three",
    description:
      "A brief description of your third project. Add links or demos when you are ready.",
    tags: ["Python", "API"],
  },
];

function Home() {
  useEffect(() => {
    const hash = window.location.hash.replace(/^#\/?/, "");
    if (hash === "projects" || hash === "contact") {
      scrollToSection(hash);
    }
  }, []);

  const handleScroll = (e, id) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <>
      <section className="flex flex-col items-center px-6 py-24 text-center sm:py-32">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-indigo-400">
          Software Developer
        </p>

        {/* <h1 className="mb-6 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Hi, I&apos;m Isaac Norris
        </h1> */}

        <p className="mb-10 max-w-2xl text-lg leading-relaxed text-slate-400">
          I build clean, thoughtful web experiences with modern tools. Explore
          my work and contact me if you&apos;d like to collaborate.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            onClick={(e) => handleScroll(e, "projects")}
            className="rounded-lg bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-400"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScroll(e, "contact")}
            className="rounded-lg border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
          >
            Contact
          </a>
        </div>
      </section>

      <section id="projects" className="px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-3xl font-bold text-white sm:text-4xl">
            Projects
          </h2>
          <p className="mb-12 max-w-2xl text-slate-400">
            A selection of things I&apos;ve built. Swap in your own projects as
            you go.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition-colors hover:border-slate-700"
              >
                <h3 className="mb-3 text-lg font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="mb-2 text-3xl font-bold text-white sm:text-4xl">
            Contact
          </h2>
          <p className="mb-10 text-slate-400">
            Have a question or want to work together? Send me a message.
          </p>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Your message..."
                className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-400 sm:w-auto"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

export default Home;
