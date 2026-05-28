import { createFileRoute } from "@tanstack/react-router";
import { Linkedin, Mail, User, ExternalLink, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import SiteShell from "@/components/SiteShell";
import AngelaPhoto from "@/assets/angela.jpg";
import DavidPhoto from "@/assets/david.jpeg";
import PrincessPhoto from "@/assets/princess.jpg";
import DenicePhoto from "@/assets/denice.jpg";
import RanePhoto from "@/assets/rane.jpg";

type Member = {
  role: string;
  name: string;
  blurb: string;
  initials: string;
  portfolio: string;
  email?: string;
  /** Optional. Drop a square image at src/assets/team/<file>.jpg, then
   *  `import myPhoto from "@/assets/team/<file>.jpg"` and set `photo: myPhoto`. */
  photo?: string;
};

const team: Member[] = [
  {
    role: "CEO & Founder",
    name: "Angela Javelosa",
    photo: AngelaPhoto,
    blurb: "Visionary leader steering Isotope Dynamics' mission to make carbon-free baseload power achievable at planetary scale.",
    initials: "CEO",
    portfolio: "https://angeljamitomyspace.my.canva.site/angelajavelosabsis1-b1",
  },
  {
    role: "Software Engineer",
    name: "David Duca",
    photo: DavidPhoto,
    blurb: "IT Infrastructure and Network Technology Specialist leading the development of robust, scalable MERN architectures.",
    initials: "SE",
    portfolio: "https://ducadavid-portfolio.vercel.app/",
  },
  {
    role: "Project Manager & QA Lead",
    name: "Princess Mae Isuga",
    photo: PrincessPhoto,
    blurb: "Leads project execution, quality assurance, and system reliability across every Nucleus Core™ release.",
    initials: "QA",
    portfolio: "https://princessmaeisuga.my.canva.site/design-graphic-design-portfolio-website-in-black-white-dark-classic-minimal-style",
  },
  {
    role: "CyberSecurity Lead",
    name: "Denice De La Cruz",
    photo: DenicePhoto,
    blurb: "Hardens telemetry pipelines, enforces zero-trust architecture and protects fissile-material chain-of-custody.",
    initials: "CS",
    portfolio: "https://dnce11.my.canva.site/denice",
  },
  {
    role: "Data Analyst & ML Engineer",
    name: "Rane Joshue Acuzar",
    photo: RanePhoto,
    blurb: "Transforms complex system data into predictive insights and intelligent machine learning solutions.",
    initials: "DA",
    portfolio: "https://example.com/member-5",
  },
];

function ProfileCard({ m, i }: { m: Member; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      className="group relative rounded-2xl border border-border bg-card/40 p-6 backdrop-blur transition-all hover:border-primary/60 hover:shadow-[0_0_50px_-12px_var(--uranium)]"
    >
      <div className="relative">
        <div className="relative mx-auto h-24 w-24">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40 group-hover:animate-spin" style={{ animationDuration: "8s" }} />
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-primary/30 to-primary/5 ring-1 ring-primary/40">
            {m.photo ? (
              <img
                src={m.photo}
                alt={m.name}
                width={512}
                height={512}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <User className="h-10 w-10 text-primary/80" />
            )}
          </div>
          <span className="absolute -bottom-1 -right-1 z-10 rounded-full bg-primary px-1.5 py-0.5 font-mono text-[9px] font-bold text-primary-foreground uranium-glow">
            {m.initials}
          </span>
        </div>

        <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-widest text-primary/80">
          {m.role}
        </p>
        <h4 className="mt-1 text-center text-lg font-semibold">{m.name}</h4>
        <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">{m.blurb}</p>

        <div className="mt-5 flex flex-col items-center gap-3">
          <a
            href={m.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-primary transition-all hover:bg-primary/15 hover:uranium-glow"
          >
            View Portfolio <ExternalLink className="h-3 w-3" />
          </a>
          <div className="flex gap-2">
            <a
              href={m.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${m.email ?? "team@isotopedynamics.io"}`}
              aria-label="Email"
              className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
      <div className="absolute -right-6 -top-6 h-36 w-36 rounded-full bg-primary/20 blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100 pointer-events-none" />
      <div className="absolute -left-6 -bottom-6 h-28 w-28 rounded-full bg-primary/10 blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-60 pointer-events-none" />
    </motion.div>
  );
}

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Isotope Dynamics" },
      { name: "description", content: "Our story, the problem we solve, and the team behind Isotope Dynamics." },
      { property: "og:title", content: "About — Isotope Dynamics" },
      { property: "og:description", content: "Our story, the problem we solve, and the team behind Isotope Dynamics." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteShell>
      <section className="relative pt-32 pb-16">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-4xl px-4 text-center md:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">// About the Company</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
            Bridging advanced physics with{" "}
            <span className="text-primary text-glow">secure data architecture.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            We don't build reactors. We build the digital nervous system that lets operators run them safely,
            efficiently, and transparently — every microsecond of every fuel cycle.
          </p>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:grid-cols-2 md:px-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-border bg-card/40 p-8 backdrop-blur"
          >
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Sparkles className="h-5 w-5" />
            </div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">// Our Story</p>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">From a whiteboard to a reactor floor.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Isotope Dynamics began as a research collaboration between physicists, software engineers, and
              cybersecurity practitioners who noticed the same problem: the world is rapidly building Small
              Modular Reactors and advanced reactors, but the digital infrastructure used to operate them is
              decades behind every other critical industry.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Inspired by the global push toward carbon-free baseload power, we set out to build the missing
              layer — a unified information system that makes nuclear operations as observable, predictable, and
              auditable as a modern cloud platform, without compromising the deterministic safety guarantees the
              industry demands.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-border bg-card/40 p-8 backdrop-blur"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-primary">// The Problem We Solve</p>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Legacy SCADA can't keep up with SMRs.</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary uranium-glow" />
                <span>Fragmented telemetry across vendors, sites, and decades of equipment.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary uranium-glow" />
                <span>No real-time digital twin to predict transients before they happen.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary uranium-glow" />
                <span>Paper-based fissile material accounting that can't satisfy modern non-proliferation audits.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary uranium-glow" />
                <span>Cyber-physical attack surface that grows every time a new operator connects.</span>
              </li>
            </ul>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Nucleus Core™ is our answer — one secure, observable, verifiable information system for the entire
              advanced-reactor fleet.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">// The Team</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">Meet the founders.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              A multi-disciplinary group of engineers, analysts, and security practitioners. Each profile links to
              the member's personal portfolio.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {team.map((m, i) => (
              <ProfileCard key={m.role} m={m} i={i} />
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}