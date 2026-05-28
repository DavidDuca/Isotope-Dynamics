import { Linkedin, Mail, User } from "lucide-react";
import { motion } from "framer-motion";
import AngelaPhoto from "@/assets/angela.jpg";

type Member = {
  role: string;
  name: string;
  blurb: string;
  initials: string;
  /** Optional. Drop a square image at src/assets/team/<file>.jpg, then
   *  `import myPhoto from "@/assets/team/<file>.jpg"` and set `photo: myPhoto`. */
  photo?: string;
};

const team: Member[] = [
  {
    role: "CEO & Founder",
    name: "Open Position",
    photo: AngelaPhoto,
    blurb: "Visionary leader steering Isotope Dynamics' mission to make carbon-free baseload power achievable at planetary scale.",
    initials: "CE",
  },
  {
    role: "Software Engineer",
    name: "David Duca",
    blurb: "IT Infrastructure and Network Technology Specialist leading the development of robust, scalable MERN architectures.",
    initials: "DD",
  },
  {
    role: "QA / Tester",
    name: "Open Position",
    blurb: "Owner of formal verification, regression testing and reactor-grade reliability across every Nucleus Core™ release.",
    initials: "QA",
  },
  {
    role: "CyberSecurity Lead",
    name: "Open Position",
    blurb: "Hardens telemetry pipelines, enforces zero-trust architecture and protects fissile-material chain-of-custody.",
    initials: "CS",
  },
  {
    role: "Data Analyst",
    name: "Open Position",
    blurb: "Turns multi-petabyte reactor telemetry into predictive insights for fuel optimization and anomaly detection.",
    initials: "DA",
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
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-opacity group-hover:opacity-70 opacity-30 pointer-events-none" />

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
          {/* Initials badge moved OUTSIDE overflow-hidden image div so it's not clipped */}
          <span className="absolute -bottom-1 -right-1 rounded-full bg-primary px-1.5 py-0.5 font-mono text-[9px] font-bold text-primary-foreground uranium-glow z-10">
            {m.initials}
          </span>
        </div>

        <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-widest text-primary/80">
          {m.role}
        </p>
        <h4 className="mt-1 text-center text-lg font-semibold">{m.name}</h4>
        <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">{m.blurb}</p>

        <div className="mt-5 flex justify-center gap-2">
          <button
            aria-label="LinkedIn"
            className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Linkedin className="h-3.5 w-3.5" />
          </button>
          <button
            aria-label="Email"
            className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Mail className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-3xl text-center reveal">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">// Who We Are</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Bridging advanced physics with{" "}
            <span className="text-primary text-glow">secure data architecture.</span>
          </h2>
          <p className="mt-6 text-muted-foreground">
            Isotope Dynamics is a Green IT and nuclear information systems company. Our mission is to make
            carbon-free baseload power achievable at planetary scale by combining deterministic reactor physics
            with hardened software engineering, formal verification, and cryptographic provenance.
          </p>
          <p className="mt-4 text-muted-foreground">
            We do not build reactors. We build the digital nervous system that lets operators run them safely,
            efficiently, and transparently — every microsecond of every fuel cycle.
          </p>
        </div>

        <div className="mt-16">
          <p className="text-center font-mono text-xs uppercase tracking-widest text-primary">// The Core Team</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {team.map((m, i) => (
              <ProfileCard key={m.role} m={m} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
