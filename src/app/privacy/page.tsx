import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, Clock3, Cookie, Eye, Mail, Shield, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy | TalePlotter",
  description: "Learn what information TalePlotter uses, how stories are shared, and how to contact us with a privacy request.",
};

const sections = [
  {
    title: "Information you provide",
    icon: Eye,
    paragraphs: [
      "When you use TalePlotter, we handle account and profile information, along with the stories and branches you create. Stories and branches are public by default, so please don’t include information you want to keep private.",
      "If you use AI image generation, the related story or branch text is sent to Cloudflare to generate an illustration.",
    ],
  },
  {
    title: "Services that help run TalePlotter",
    icon: Shield,
    paragraphs: [
      "TalePlotter uses Clerk for sign-in and account services, Google Analytics to understand site usage, and Vercel Speed Insights to monitor site performance. Cloudflare is used for AI image generation.",
      "These services may process information needed to provide their features. Their own privacy terms also apply to information they handle.",
    ],
  },
  {
    title: "Cookies and usage information",
    icon: Cookie,
    paragraphs: [
      "TalePlotter and the services it uses may rely on cookies or similar technologies for sign-in, site analytics, and performance measurement. Your browser may let you manage cookies; blocking them can affect how parts of the site work.",
      "Analytics and performance tools help us understand how the site is used and how it is working.",
    ],
  },
  {
    title: "How long information is kept",
    icon: Clock3,
    paragraphs: [
      "We don’t currently have a defined data-retention schedule. If you’d like to ask about your information or request deletion of your account or content, email us. We’ll respond to your request and let you know what can be removed.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="relative overflow-hidden rounded-3xl border border-primary/15 bg-accent p-7 sm:p-10 lg:p-14">
        <div aria-hidden="true" className="absolute -right-8 -top-10 text-primary/10">
          <Shield size={220} strokeWidth={0.75} />
        </div>
        <div className="relative max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/80 px-3 py-1.5 text-sm text-primary">
            <Shield size={16} aria-hidden="true" />
            Your stories, your perspective
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">Privacy, in plain language.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Here’s what TalePlotter uses to run the service, and what to know before you share a story or generate an image.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
            <Eye size={16} aria-hidden="true" />
            Stories and branches are public by default.
          </p>
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
        <div className="space-y-4">
          {sections.map(({ title, icon: Icon, paragraphs }) => (
            <section key={title} className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <h2 className="text-xl font-bold text-foreground">{title}</h2>
              </div>
              <div className="mt-5 space-y-3 text-sm leading-7 text-muted-foreground sm:text-base">
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>

        <aside className="rounded-2xl border border-primary/15 bg-accent/70 p-6 lg:sticky lg:top-24">
          <div className="flex size-10 items-center justify-center rounded-xl bg-card text-primary">
            <Mail size={19} aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-foreground">Questions or a data request?</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Email us to ask about your information or request deletion of your account or content.
          </p>
          <a href="mailto:elisha@taleplotter.app" className="mt-4 inline-flex items-center gap-2 break-all font-semibold text-primary hover:underline">
            <Mail size={16} aria-hidden="true" />
            elisha@taleplotter.app
          </a>
          <div className="mt-6 flex items-start gap-2 border-t border-primary/15 pt-5 text-xs leading-5 text-muted-foreground">
            <Sparkles className="mt-0.5 shrink-0 text-primary" size={15} aria-hidden="true" />
            <span>When generating an image, the related story or branch text is sent to Cloudflare.</span>
          </div>
        </aside>
      </div>

      <p className="mt-8 flex items-start gap-2 text-sm leading-6 text-muted-foreground">
        <BarChart3 className="mt-0.5 shrink-0 text-primary" size={17} aria-hidden="true" />
        We’re still improving how we explain and manage data practices. If something here is unclear, please <Link href="/contact" className="font-medium text-primary underline underline-offset-4">contact us</Link>.
      </p>
    </main>
  );
}