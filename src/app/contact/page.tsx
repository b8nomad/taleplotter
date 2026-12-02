import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, Mail, MessageCircle, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | TalePlotter",
  description: "Get in touch with the TalePlotter team about stories, feedback, or privacy requests.",
};

const contactTopics = [
  { title: "Share feedback", description: "Have an idea that could make storytelling more fun? I’d love to hear it.", icon: MessageCircle },
  { title: "Privacy or account request", description: "Email to ask about your data or request account and content deletion.", icon: ShieldCheck },
];

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <section className="grid overflow-hidden rounded-3xl border border-primary/15 bg-accent lg:grid-cols-[1.15fr_0.85fr]">
        <div className="p-7 sm:p-10 lg:p-14">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/80 px-3 py-1.5 text-sm text-primary">
            <Mail size={16} aria-hidden="true" />
            Contact TalePlotter
          </p>
          <h1 className="mt-6 max-w-xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
            Every good story starts with a conversation.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
            Questions, feedback, collaboration ideas—or just want to say hi? Write to Elisha and let’s talk.
          </p>
          <a
            href="mailto:elisha@taleplotter.app"
            className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <Mail size={18} aria-hidden="true" />
            elisha@taleplotter.app
            <ArrowDownRight className="ml-1" size={17} aria-hidden="true" />
          </a>
          <p className="mt-3 text-sm text-muted-foreground">Email is the best way to reach us.</p>
        </div>

        <div className="flex flex-col justify-center gap-3 border-t border-primary/10 bg-card/70 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">What’s on your mind?</p>
          {contactTopics.map(({ title, description, icon: Icon }) => (
            <div key={title} className="rounded-2xl border border-border bg-background p-5">
              <Icon size={20} className="text-primary" aria-hidden="true" />
              <h2 className="mt-3 font-semibold text-foreground">{title}</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
          ))}
          <p className="px-1 pt-2 text-sm leading-6 text-muted-foreground">
            For details on the information TalePlotter uses, read our{" "}
            <Link href="/privacy" className="font-medium text-primary underline underline-offset-4">privacy page</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}