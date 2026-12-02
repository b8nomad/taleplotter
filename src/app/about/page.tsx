import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GitBranch, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About | TalePlotter",
  description: "Meet TalePlotter, a collaborative storytelling platform where one beginning can lead to many different stories.",
};

const branches = [
  { label: "A bold choice", className: "sm:translate-y-0" },
  { label: "A new perspective", className: "sm:translate-y-5" },
  { label: "An unexpected turn", className: "sm:-translate-y-1" },
];

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <section className="relative overflow-hidden rounded-3xl border border-primary/15 bg-accent px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
        <div aria-hidden="true" className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[40px] border-primary/5 sm:h-96 sm:w-96" />
        <div className="relative max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/80 px-3 py-1.5 text-sm text-primary">
            <GitBranch size={16} aria-hidden="true" />
            A new era of storytelling
          </p>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
            One beginning.
            <br />
            <span className="text-primary">A world of what-ifs.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            TalePlotter is a collaborative storytelling platform where readers and writers explore different narratives growing from a shared beginning.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/explore" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90">
              Explore stories <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/pen" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-primary/25 bg-card px-5 py-3 font-semibold text-primary transition hover:bg-background">
              Write a branch
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">The idea</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">Stories shouldn’t have to end at one point of view.</h2>
        </div>
        <div className="space-y-4 text-base leading-7 text-muted-foreground">
          <p>
            It started with a familiar developer thought: what if the branching paths of a code repository could work for stories? A story could begin in one place, then grow in many directions as different people imagine what happens next.
          </p>
          <p>
            On TalePlotter, readers don’t have to stop at the author’s first ending. They can follow another path, discover a different perspective, or contribute a branch of their own. The result is a story shaped by a community, one paragraph at a time.
          </p>
        </div>
      </section>

      <section aria-labelledby="how-it-works" className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">A story, branching out</p>
          <h2 id="how-it-works" className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">Pick a path. Make it yours.</h2>
          <p className="mt-4 leading-7 text-muted-foreground">Each paragraph is a branch. Start at the root, then choose from up to five immediate continuations—or write the next possibility.</p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-[1fr_auto_2fr] sm:items-center sm:gap-5">
          <div className="rounded-2xl border border-primary/20 bg-accent/70 p-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">The root</span>
            <p className="mt-2 font-semibold text-foreground">A shared beginning</p>
          </div>
          <div className="hidden text-primary/50 sm:block" aria-hidden="true">→</div>
          <div className="grid gap-3 sm:grid-cols-3">
            {branches.map((branch) => (
              <div key={branch.label} className={`rounded-2xl border border-border bg-background p-4 ${branch.className}`}>
                <GitBranch size={18} className="text-primary" aria-hidden="true" />
                <p className="mt-3 text-sm font-medium leading-5 text-foreground">{branch.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl bg-accent/60 p-4 sm:p-5">
          <Sparkles className="mt-0.5 shrink-0 text-primary" size={19} aria-hidden="true" />
          <p className="text-sm leading-6 text-muted-foreground">
            AI-generated illustrations bring story details to life, while the branches themselves remain the work of the people imagining them.
          </p>
        </div>
      </section>

      <section className="mt-16 grid gap-6 sm:mt-20 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Built by</p>
          <h2 className="mt-3 text-3xl font-bold text-foreground">Elisha Smile</h2>
          <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
            I’m a developer who believes stories are part of what makes us human. We can share the same starting point and still see entirely different possibilities. TalePlotter is my way of giving those possibilities room to grow.
          </p>
        </div>
        <Link href="/contact" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
          Say hello <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
