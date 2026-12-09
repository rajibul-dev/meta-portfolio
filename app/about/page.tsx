import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
};

export default function About() {
  return (
    <main>
      <article className="primary-container pt-18 pb-20">
        <h1 className="mb-12 max-md:text-4xl max-xs3:text-3xl font-serif text-5xl text-sand-900">
          About Me
        </h1>

        <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-12">
          <div className="order-1 mx-auto w-full max-w-90 md:order-2 md:mx-0 md:shrink-0 md:ml-auto md:mr-0">
            <figure>
              <div className="aspect-3/4 rotate-2 overflow-hidden border border-sand-300 bg-sand-200 p-2">
                <Image
                  src="/images/rajibul-islam.jpg"
                  alt="Rajibul Islam"
                  width={800}
                  height={1067}
                  className="h-full w-full object-cover grayscale opacity-90"
                />
              </div>

              <figcaption className="mt-4 text-center font-mono text-xs text-sand-500">
                Rajibul Islam - 2026
              </figcaption>
            </figure>
          </div>

          <div className="order-2 max-w-3xl text-xl leading-[1.7] max-md3:text-lg max-xs3:leading-[1.6] text-sand-800 md:order-1">
            <p className="mb-6 font-serif text-2xl leading-relaxed text-sand-900">
              I'm Rajibul. Online, I usually go by Raji, or ラジ.
            </p>

            <Paragraph>
              I'm a software developer who likes understanding how things work
              and building things that are useful.
            </Paragraph>

            <Paragraph>
              I originally got interested in software through the web. When I
              learned HTML and CSS, I was fascinated by the fact that I could
              create something that looked like the websites I used every day.
              JavaScript opened up another level of possibilities: programming
              meant I could make things actually do things, and learning more
              gave me more abilities to build different kinds of software.
            </Paragraph>

            <Paragraph>
              That curiosity has stayed with me. These days, I'm focusing on
              strengthening my programming fundamentals, improving my software
              engineering practices and developer experience, and deepening my
              understanding of computer science and the systems underlying the
              abstractions we use every day. I've found that the more I
              understand what is underneath the abstractions, the more
              possibilities I see for things I could build.
            </Paragraph>

            <Paragraph>
              My experience so far is primarily with the JavaScript ecosystem:
              React, Next.js, Node.js, TypeScript, and Express.js. I've built
              personal projects as well as a freelance client software,
              Voccaria.
            </Paragraph>

            <Paragraph>
              I'm expanding into C# and .NET, ASP.NET, NestJS, because they are
              some mature opiniated frameworks that would let me practice my
              foundations, programming architecture, and let me focus on the
              product layer and the business logic and won't make me wrestle
              with the underlying plumbing.
            </Paragraph>

            <Paragraph>
              I'm also interested in Game Development, hence why I'm choosing C#
              over other mature backend frameworks of other languages, like
              Django, Spring Boot, etc. I'm sure my ASP.NET and NestJS knowledge
              will translate over to any other mature backend framework, if my
              future job requires me to work with one. I'm learning game
              development with Godot and Unity.It's my job search phase so my
              focus is more towards backend development, but I will keep
              learning game development as much as I can. I'm also interested in
              3D creation with Blender, but it's limited to being a weekend
              activity for now.
            </Paragraph>

            <Paragraph>
              Software is a major part of what I want to do, but it isn't the
              only thing I want to make.
            </Paragraph>

            <Paragraph>
              Singing is an important part of my life, and I want to keep
              developing as a singer while exploring voice acting and other
              forms of entertainment. I'm learning Japanese because I genuinely
              enjoy the language, music, and the culture.
            </Paragraph>

            <Paragraph>
              I don't want to decide too early what the final shape of all this
              has to be. I like the idea of becoming capable of making very
              different kinds of things, and letting the things I make tell that
              story over time.
            </Paragraph>

            <h2 className="mt-12 mb-6 max-md3:text-2xl font-serif text-3xl text-sand-900">
              Why This Website Exists
            </h2>

            <Paragraph>
              This is my corner of the internet. It's where I keep my projects,
              case studies, writing, experiments, and the things I'm learning.
              Some things here will be finished work; others will simply
              document something I'm still figuring out.
            </Paragraph>

            <Paragraph>
              I also want it to be useful to people, or reach people who might
              want to work with me. A résumé can tell you what technologies I've
              used, but my personal website can show you way more about how I
              think, what I care about, and what I can do.
            </Paragraph>

            <Paragraph>
              So this site is both a record of what I've made and a place for
              what comes next. And it can also adapt to my change of plans and
              interests over time.
            </Paragraph>
          </div>
        </div>
      </article>
    </main>
  );
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return <p className="mb-6">{children}</p>;
}
