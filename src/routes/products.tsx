import { createFileRoute } from "@tanstack/react-router";
import { Users, Cpu, Code2, Workflow, Database, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import SiteShell from "@/components/SiteShell";

type Component = {
  icon: typeof Users;
  tag: string;
  title: string;
  lead: string;
  points: string[];
};

const components: Component[] = [
  {
    icon: Users,
    tag: "01 · People",
    title: "Who Uses Nucleus Core™",
    lead: "The humans in the loop — from the control room to the regulator's desk.",
    points: [
      "Reactor operators and shift supervisors at SMR and advanced-reactor sites.",
      "Nuclear engineers running fuel-cycle optimization and transient analysis.",
      "Cybersecurity and compliance officers monitoring zero-trust telemetry.",
      "IAEA, NRC and national regulators consuming verifiable audit feeds.",
      "Our own SRE and customer-success staff providing 24/7 mission support.",
    ],
  },
  {
    icon: Cpu,
    tag: "02 · Hardware",
    title: "The Physical Layer",
    lead: "Reactor-grade sensors and edge compute, hardened for industrial environments.",
    points: [
      "Industrial IoT sensors for neutron flux, temperature, pressure, and coolant flow.",
      "Edge gateway servers co-located inside the plant's secure I&C network.",
      "Redundant on-prem GPU clusters running the high-fidelity digital twin.",
      "Tamper-evident HSMs for cryptographic signing of the material ledger.",
      "Operator workstations, tablets and large-format SOC display walls.",
    ],
  },
  {
    icon: Code2,
    tag: "03 · Software",
    title: "Applications & Platforms",
    lead: "A modern, MERN-based stack with physics-informed AI at its core.",
    points: [
      "Nucleus Core™ web platform — React + TanStack Start single-page experience.",
      "Node.js telemetry ingestion services with sub-millisecond event routing.",
      "MongoDB time-series store for petabyte-scale reactor history.",
      "Physics-informed ML models served via a Python inference layer.",
      "Hardened Linux on edge gateways; zero-trust mesh networking everywhere.",
    ],
  },
  {
    icon: Workflow,
    tag: "04 · Process",
    title: "How the Service Is Delivered",
    lead: "From first contact to live operation, in five auditable steps.",
    points: [
      "Step 1 — Discovery: customer submits a Request a Demo from the website.",
      "Step 2 — Onboarding: our team co-designs the telemetry schema with the operator.",
      "Step 3 — Deployment: edge gateways are installed inside the I&C network.",
      "Step 4 — Live Operation: the dashboard streams real-time twin + AI insights.",
      "Step 5 — Reporting: signed audit bundles are delivered to regulators on demand.",
    ],
  },
  {
    icon: Database,
    tag: "05 · Data",
    title: "What We Collect, Analyze & Secure",
    lead: "High-value reactor data, encrypted in flight and at rest.",
    points: [
      "Real-time telemetry: neutron flux, thermal-hydraulics, coolant chemistry.",
      "Equipment health signatures for predictive maintenance forecasting.",
      "Fissile material chain-of-custody events written to a verified ledger.",
      "Cybersecurity event logs from every node in the zero-trust mesh.",
      "Anonymized fleet-wide benchmarks shared with consenting operators.",
    ],
  },
];

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products & Services — Isotope Dynamics" },
      {
        name: "description",
        content:
          "Nucleus Core™ explained through the 5 core components of an Information System: People, Hardware, Software, Process, and Data.",
      },
      { property: "og:title", content: "Products & Services — Isotope Dynamics" },
      { property: "og:description", content: "Nucleus Core™ explained through the 5 core components of an Information System." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <SiteShell>
      <section className="relative pt-32 pb-12">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-4xl px-4 text-center md:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">// Products & Services</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
            Nucleus Core<span className="text-primary">™</span> — by the{" "}
            <span className="text-primary text-glow">5 components of IS.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Our flagship platform is more than software. It is a complete information system. Here is how each of
            the five core IS components — People, Hardware, Software, Process, and Data — powers what we deliver.
          </p>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="space-y-6">
            {components.map((c, i) => (
              <motion.article
                key={c.tag}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card/40 p-8 backdrop-blur transition-all hover:border-primary/60 hover:shadow-[0_0_50px_-12px_var(--uranium)]"
              >
                <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl opacity-30 transition-opacity group-hover:opacity-60" />
                <div className="relative grid gap-8 md:grid-cols-[1fr_2fr]">
                  <div>
                    <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <c.icon className="h-7 w-7" />
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-primary/80">{c.tag}</p>
                    <h2 className="mt-2 text-2xl font-semibold md:text-3xl">{c.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.lead}</p>
                  </div>
                  <ul className="space-y-3 md:border-l md:border-border md:pl-8">
                    {c.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                        <ArrowRight className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
