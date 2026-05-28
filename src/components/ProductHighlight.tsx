import { Cpu, Flame, ShieldCheck, Link2, Gauge, Network } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Cpu,
    title: "High-Fidelity Digital Twin",
    desc: "Sub-millisecond physics-informed simulation of every reactor sub-system, mirrored continuously against live telemetry.",
  },
  {
    icon: Flame,
    title: "Green Burn Fuel Optimizer",
    desc: "AI-driven core loading patterns that extend cycle length, reduce waste, and maximize useful energy per kg of fuel.",
  },
  {
    icon: ShieldCheck,
    title: "Autonomous Passive Safety I&C",
    desc: "Defense-in-depth instrumentation & control with autonomous decision pathways for inherent passive safety responses.",
  },
  {
    icon: Link2,
    title: "Verified Material Ledger",
    desc: "Tamper-evident blockchain ledger for fissile material chain-of-custody, audit and non-proliferation compliance.",
  },
];

const services = [
  { icon: Gauge, title: "Operational Telemetry Cloud", desc: "Unified SCADA/DCS aggregation across the fleet." },
  { icon: Network, title: "Predictive Maintenance Mesh", desc: "Failure forecasting at the component level." },
  { icon: Cpu, title: "Regulatory Co-pilot", desc: "AI assistant trained on NRC, IAEA & national codes." },
];

export default function ProductHighlight() {
  return (
    <section id="product" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">// Core Information System</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Nucleus Core<span className="text-primary">™</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A unified information system engineered for next-generation reactors. Built on a hardened MERN architecture with
            domain-specific physics models, secure telemetry pipelines, and verifiable provenance.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card/40 p-6 backdrop-blur transition-all hover:border-primary/60 hover:bg-card hover:shadow-[0_0_40px_-10px_var(--cyan-glow)]"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>

        <div id="services" className="mt-24">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">// Services</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-4xl">Enterprise Modules</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-xl border border-border bg-card/40 p-5 transition-colors hover:border-primary/50">
                <s.icon className="mb-3 h-5 w-5 text-primary" />
                <h4 className="font-medium">{s.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
