// import ExternalLinkInline from "../_components/ui/external-link-inline";

const currentFocusData = {
  learning: [
    <span key="backend-devlopment">
      <strong>ASP.NET</strong>, and <strong>NestJS</strong>, because they are
      some <strong>mature opiniated backend frameworks</strong> that would let
      me practice my foundations, programming architecture, and let me focus on
      the product layer and the business logic and won't make me wrestle with
      the underlying plumbing.
    </span>,
    <span key="cloud">
      Learning Cloud, DevOps, Systems Engineering and Linux deeply. To be able
      to <strong>deploy anything</strong>, and with much less cost (even
      zero-cost solutions) where a modern PaaS would charge more. It's a really
      powerful capability! My background in full-stack and the recent deeper
      backend focus gives me a solid foundation for it. This layer of learning
      happens when I have a project to deploy.
    </span>,
    "Game development with C#/.NET and Godot. I also plan to learn Blender for 3D modeling.",
    <span key="japanese">
      Japanese Language (日本語):
      <br />I want to improve my input and output in Japanese! I keep expanding
      my vocabulary, practicing them in output, learning through immersion,
      slowly getting my brain to start thinking in Japanese!
    </span>,
    "Working on my singing: focusing on the problem areas, largely psychological issues. Bettering my foundation, clean singing, and then slowly building myself for the types of distortion techniques I want to be able to do.",
  ],
  building: [
    "This website: I'll be writing content, case studies of past projects, and overall improve the website as I encounter the needs for it.",
  ],
};

export default function CurrentFocus() {
  return (
    <section
      id="current-focus"
      className="bg-sand-100 mx-auto mt-12 sm:mb-26 px-20 py-14 max-sm:px-8 max-sm:py-14 border border-sand-200 rounded-lg max-w-6xl"
    >
      <h2 className="mb-10 font-serif text-sand-900 text-3xl">Current Focus</h2>

      <div className="flex max-sm:flex-col gap-12">
        <div className="flex-1">
          <h3 className="mb-5 font-mono text-sand-600 text-base uppercase tracking-wide">
            Learning
          </h3>

          <ul className="space-y-3 text-base text-sand-800">
            {currentFocusData.learning.map((item, i) => (
              <li
                key={i}
                className="flex gap-3"
              >
                <span className="text-sand-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex-1">
          <h3 className="mb-5 font-mono text-sand-600 text-base uppercase tracking-wide">
            Building
          </h3>

          <ul className="space-y-3 text-base text-sand-800">
            {currentFocusData.building.map((item, i) => (
              <li
                key={i}
                className="flex gap-3"
              >
                <span className="text-sand-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
