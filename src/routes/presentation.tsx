import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Leaf, Play, Users, Clock, Sparkles } from "lucide-react";
import SiteShell from "@/components/SiteShell";

export const Route = createFileRoute("/presentation")({
  head: () => ({
    meta: [
      { title: "Video Presentation — Sustainable / Green IT | Isotope Dynamics" },
      {
        name: "description",
        content:
          "Group video presentation on Sustainable / Green IT — covering definition, pros and cons, emerging technologies, and our verdict.",
      },
      { property: "og:title", content: "Video Presentation — Sustainable / Green IT" },
      {
        property: "og:description",
        content:
          "Watch our IS Trends group presentation on Sustainable / Green IT.",
      },
    ],
  }),
  component: PresentationPage,
});

const sections = [
  {
    n: "01",
    title: "Introduction",
    body: "Why Green IT matters today and the real-world business need that created the trend.",
  },
  {
    n: "02",
    title: "Definition",
    body: "What Sustainable / Green IT is, how the technology works, and real companies adopting it.",
  },
  {
    n: "03",
    title: "Pros & Cons",
    body: "Business advantages weighed against costs, risks, and data-security challenges.",
  },
  {
    n: "04",
    title: "Emerging Technologies",
    body: "New tools and features shaping Green IT and where experts see it going next.",
  },
  {
    n: "05",
    title: "Conclusion",
    body: "A summary of our key points and our verdict — adopt now, wait, or proceed with caution.",
  },
];

function PresentationPage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-background to-background" />
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              <Leaf className="h-3.5 w-3.5 text-primary" />
              IS Trends · Group Presentation
            </div>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              Sustainable / <span className="text-primary text-glow">Green IT</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
              A professional video presentation exploring how sustainable computing is reshaping
              modern business — from energy-efficient infrastructure to responsible data practices.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1">
                <Clock className="h-3.5 w-3.5 text-primary" /> 8–12 minutes
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1">
                <Users className="h-3.5 w-3.5 text-primary" /> Full group on camera
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5 text-primary" /> Topic: Green IT
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-10 overflow-hidden rounded-2xl border border-border/60 bg-card/40 shadow-2xl shadow-primary/10 backdrop-blur"
          >
            <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
              <iframe
                src="https://drive.google.com/file/d/1nDIRC8aEzgM0syq3zSAvSPd2ayuCtKVi/preview"
                title="Sustainable / Green IT — Group Video Presentation"
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 px-4 py-3 text-xs text-muted-foreground md:px-6">
              <span className="inline-flex items-center gap-2">
                <Play className="h-3.5 w-3.5 text-primary" />
                Hosted on Google Drive
              </span>
              <a
                href="https://drive.google.com/file/d/1nDIRC8aEzgM0syq3zSAvSPd2ayuCtKVi/view?usp=drive_link"
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:underline"
              >
                Open in a new tab →
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                What the presentation covers
              </h2>
              <p className="mt-2 text-sm text-muted-foreground md:text-base">
                Five core sections, structured to the assignment brief.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((s, i) => (
              <motion.article
                key={s.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group rounded-xl border border-border/60 bg-card/40 p-5 backdrop-blur transition-colors hover:border-primary/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-primary">{s.n}</span>
                  <Leaf className="h-4 w-4 text-primary/70 transition-transform group-hover:rotate-12" />
                </div>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
