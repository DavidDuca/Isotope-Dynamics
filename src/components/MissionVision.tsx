import { Target, Telescope } from "lucide-react";
import { motion } from "framer-motion";

const cards = [
  {
    icon: Target,
    tag: "// Mission",
    title: "Our Mission",
    body:
      "To equip the next generation of nuclear operators with a secure, intelligent information system that turns reactor physics into safe, transparent, carbon-free electricity — serving utilities, research institutions, and regulators with verifiable, real-time control intelligence.",
  },
  {
    icon: Telescope,
    tag: "// Vision",
    title: "Our Vision",
    body:
      "By 2035, every Small Modular Reactor and advanced reactor on the planet runs on a unified digital nervous system — Nucleus Core™ — making nuclear energy the most trusted, data-driven, and abundant source of clean baseload power on Earth.",
  },
];

export default function MissionVision() {
  return (
    <section id="mission" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">// Purpose</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Powering the world, <span className="text-primary text-glow">responsibly.</span>
          </h2>
          <p className="mt-6 text-muted-foreground">
            Isotope Dynamics exists to make the cleanest energy on Earth also the smartest. Our mission and vision
            anchor every line of code, every model, and every decision we make.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/40 p-8 backdrop-blur transition-all hover:border-primary/60 hover:shadow-[0_0_50px_-12px_var(--uranium)]"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl opacity-40 transition-opacity group-hover:opacity-80" />
              <div className="relative">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <c.icon className="h-6 w-6" />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary/80">{c.tag}</p>
                <h3 className="mt-2 text-2xl font-semibold">{c.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{c.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
